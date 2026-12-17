const prisma = require("./prisma");
const { DateTime } = require("luxon");

const ACTIVE_STATUSES = ["PENDING", "IN_PROGRESS"];

const RECURRENCE_FREQUENCIES = ["DAILY", "WEEKLY", "MONTHLY"];

// ==========================================
// DATE HELPERS
// ==========================================

// Validate timezone.
function validateTimeZone(timeZone) {
  const dateTime = DateTime.now().setZone(timeZone);

  if (!dateTime.isValid) {
    throw new Error("Invalid timezone provided");
  }

  return dateTime;
}


// Convert a date into a calendar date in the selected timezone.
function getCalendarDate(date, timeZone) {
  let result;

  if (date instanceof Date) {
    result = DateTime.fromJSDate(date, {
      zone: "utc",
    }).setZone(timeZone);
  } else {
    result = DateTime.fromISO(String(date), {
      zone: timeZone,
    });
  }

  if (!result.isValid) {
    throw new Error("Invalid date provided");
  }

  return result.startOf("day");
}


// Generate occurrence dates between startDate and endDate.
function generateOccurrenceDates(
  startDate,
  endDate,
  frequency,
  timeZone = "Africa/Lagos"
) {
  if (!RECURRENCE_FREQUENCIES.includes(frequency)) {
    throw new Error("Invalid recurrence frequency");
  }

  validateTimeZone(timeZone);

  let currentDate = getCalendarDate(startDate, timeZone);
  const finalDate = getCalendarDate(endDate, timeZone);

  if (currentDate > finalDate) {
    throw new Error("startDate cannot be after endDate");
  }

  const dates = [];

  // Preserve the original day for monthly recurrence.
  const originalDay = currentDate.day;

  while (currentDate <= finalDate) {
    dates.push(currentDate.toUTC().toJSDate());

    if (frequency === "DAILY") {
      currentDate = currentDate.plus({ days: 1 });

    } else if (frequency === "WEEKLY") {
      currentDate = currentDate.plus({ weeks: 1 });

    } else if (frequency === "MONTHLY") {
      const nextMonth = currentDate.plus({ months: 1 });

      const lastDay = nextMonth.daysInMonth;

      currentDate = nextMonth.set({
        day: Math.min(originalDay, lastDay),
      });
    }
  }

  return dates;
}


// Calculate deadline and grace deadline using the promise timezone.
function calculateOccurrenceDeadline(
  dueDate,
  deadlineHour,
  deadlineMinute,
  gracePeriodMinutes,
  timeZone = "Africa/Lagos"
) {
  validateTimeZone(timeZone);

  if (
    deadlineHour === null ||
    deadlineHour === undefined ||
    deadlineMinute === null ||
    deadlineMinute === undefined
  ) {
    return {
      deadlineAt: null,
      graceDeadline: null,
    };
  }

  if (
    !Number.isInteger(deadlineHour) ||
    deadlineHour < 0 ||
    deadlineHour > 23
  ) {
    throw new Error("deadlineHour must be between 0 and 23");
  }

  if (
    !Number.isInteger(deadlineMinute) ||
    deadlineMinute < 0 ||
    deadlineMinute > 59
  ) {
    throw new Error("deadlineMinute must be between 0 and 59");
  }

  if (
    !Number.isInteger(gracePeriodMinutes) ||
    gracePeriodMinutes < 0
  ) {
    throw new Error("gracePeriodMinutes must be zero or greater");
  }

  const localDueDate = getCalendarDate(dueDate, timeZone);

  const deadline = localDueDate.set({
    hour: deadlineHour,
    minute: deadlineMinute,
    second: 0,
    millisecond: 0,
  });

  const grace = deadline.plus({
    minutes: gracePeriodMinutes,
  });

  return {
    deadlineAt: deadline.toUTC().toJSDate(),
    graceDeadline: grace.toUTC().toJSDate(),
  };
}


// ==========================================
// 1. GENERATE PROMISE OCCURRENCES
// ==========================================

async function createPromiseOccurrences(tx, promise) {
  let occurrenceDates = [];

  if (promise.promiseType === "ONE_TIME") {
    if (!promise.dueDate) {
      throw new Error("A dueDate is required for a one-time promise");
    }

    occurrenceDates = [
      getCalendarDate(
        promise.dueDate,
        promise.timeZone
      ).toUTC().toJSDate(),
    ];

  } else if (promise.promiseType === "CONTINUOUS") {
    if (!promise.startDate || !promise.endDate) {
      throw new Error(
        "startDate and endDate are required for continuous promises"
      );
    }

    if (!promise.recurrenceFrequency) {
      throw new Error("recurrenceFrequency is required");
    }

    occurrenceDates = generateOccurrenceDates(
      promise.startDate,
      promise.endDate,
      promise.recurrenceFrequency,
      promise.timeZone
    );

  } else {
    throw new Error("Invalid promise type");
  }

  const occurrenceData = occurrenceDates.map((dueDate) => {
    const { deadlineAt, graceDeadline } =
      calculateOccurrenceDeadline(
        dueDate,
        promise.dailyDeadlineHour,
        promise.dailyDeadlineMinute,
        promise.gracePeriodMinutes,
        promise.timeZone
      );

    return {
      promiseId: promise.id,
      dueDate,
      deadlineAt,
      graceDeadline,
      status: "PENDING",
    };
  });

  if (occurrenceData.length > 0) {
    await tx.promiseOccurrence.createMany({
      data: occurrenceData,
      skipDuplicates: true,
    });
  }

  return occurrenceData;
}


// ==========================================
// 2. AUTOMATICALLY MARK MISSED OCCURRENCES
// ==========================================

async function reconcileMissedOccurrences(now = new Date()) {
  const expiredOccurrences = await prisma.promiseOccurrence.findMany({
    where: {
      status: { in: ACTIVE_STATUSES },
      graceDeadline: {
        not: null,
        lte: now,
      },
      promise: {
        status: { in: ACTIVE_STATUSES },
      },
    },
    include: {
      promise: true,
    },
  });

  if (expiredOccurrences.length === 0) {
    return 0;
  }

  const result = await prisma.$transaction(async (tx) => {
    let missedCount = 0;

    for (const occurrence of expiredOccurrences) {
      const updated = await tx.promiseOccurrence.updateMany({
        where: {
          id: occurrence.id,
          status: { in: ACTIVE_STATUSES },
          graceDeadline: {
            not: null,
            lte: now,
          },
        },
        data: {
          status: "MISSED",
        },
      });

      if (updated.count === 1) {
        missedCount++;

        // Only a one-time promise itself becomes MISSED.
        if (occurrence.promise.promiseType === "ONE_TIME") {
          await tx.promise.updateMany({
            where: {
              id: occurrence.promiseId,
              status: { in: ACTIVE_STATUSES },
            },
            data: {
              status: "MISSED",
            },
          });
        }
      }
    }

    return missedCount;
  });

  return result;
}


// ==========================================
// 3. FULFILL AN OCCURRENCE
// ==========================================

async function fulfillOccurrence(
  userId,
  promiseId,
  occurrenceId,
  now = new Date()
) {
  const promise = await prisma.promise.findFirst({
    where: {
      id: Number(promiseId),
      userId: Number(userId),
      status: { in: ACTIVE_STATUSES },
    },
  });

  if (!promise) {
    return {
      error: "Promise not found or no longer active",
      statusCode: 404,
    };
  }

  const occurrence = await prisma.promiseOccurrence.findFirst({
    where: {
      id: Number(occurrenceId),
      promiseId: promise.id,
    },
  });

  if (!occurrence) {
    return {
      error: "Promise occurrence not found",
      statusCode: 404,
    };
  }

  if (!ACTIVE_STATUSES.includes(occurrence.status)) {
    return {
      error: "This occurrence has already been resolved",
      statusCode: 409,
    };
  }

  if (occurrence.graceDeadline && now >= occurrence.graceDeadline) {
    await reconcileMissedOccurrences(now);

    return {
      error: "The grace period for this occurrence has expired",
      statusCode: 409,
    };
  }

  const result = await prisma.$transaction(async (tx) => {
    const updatedOccurrence = await tx.promiseOccurrence.updateMany({
      where: {
  id: occurrence.id,
  status: { in: ACTIVE_STATUSES },
  promise: {
    status: { in: ACTIVE_STATUSES },
  },
},
      data: {
        status: "FULFILLED",
        completedAt: now,
      },
    });

    if (updatedOccurrence.count !== 1) {
      return null;
    }

    await tx.promise.update({
      where: {
        id: promise.id,
      },
      data: {
        fulfilledCount: {
          increment: 1,
        },
        ...(promise.promiseType === "ONE_TIME" && {
          status: "FULFILLED",
          completedAt: now,
        }),
      },
    });

    return tx.promiseOccurrence.findUnique({
      where: {
        id: occurrence.id,
      },
    });
  });

  if (!result) {
    return {
      error: "This occurrence has already been resolved",
      statusCode: 409,
    };
  }

  return {
    occurrence: result,
  };
}


// ==========================================
// 4. MANUALLY MARK AN OCCURRENCE AS MISSED
// ==========================================

async function markOccurrenceMissed(
  userId,
  promiseId,
  occurrenceId
) {
  const occurrence = await prisma.promiseOccurrence.findFirst({
    where: {
      id: Number(occurrenceId),
      promiseId: Number(promiseId),
      promise: {
        userId: Number(userId),
        status: { in: ACTIVE_STATUSES },
      },
    },
    include: {
      promise: true,
    },
  });

  if (!occurrence) {
    return {
      error: "Promise occurrence not found",
      statusCode: 404,
    };
  }

  if (!ACTIVE_STATUSES.includes(occurrence.status)) {
    return {
      error: "This occurrence has already been resolved",
      statusCode: 409,
    };
  }

  const result = await prisma.$transaction(async (tx) => {
    const updated = await tx.promiseOccurrence.updateMany({
      where: {
        id: occurrence.id,
        status: { in: ACTIVE_STATUSES },
      },
      data: {
        status: "MISSED",
      },
    });

    if (updated.count !== 1) {
      return null;
    }

    if (occurrence.promise.promiseType === "ONE_TIME") {
      await tx.promise.updateMany({
        where: {
          id: occurrence.promiseId,
          status: { in: ACTIVE_STATUSES },
        },
        data: {
          status: "MISSED",
        },
      });
    }

    return tx.promiseOccurrence.findUnique({
      where: {
        id: occurrence.id,
      },
    });
  });

  if (!result) {
    return {
      error: "This occurrence has already been resolved",
      statusCode: 409,
    };
  }

  return {
    occurrence: result,
  };
}


// ==========================================
// 5. CORRECT A MISSED OCCURRENCE
// ==========================================

async function correctMissedOccurrence(
  userId,
  promiseId,
  occurrenceId,
  correctionReason,
  now = new Date()
) {
  if (
    !correctionReason ||
    typeof correctionReason !== "string" ||
    !correctionReason.trim()
  ) {
    return {
      error: "A correction reason is required",
      statusCode: 400,
    };
  }

  const occurrence = await prisma.promiseOccurrence.findFirst({
    where: {
      id: Number(occurrenceId),
      promiseId: Number(promiseId),
      promise: {
        userId: Number(userId),
      },
    },
    include: {
      promise: true,
    },
  });

  if (!occurrence) {
    return {
      error: "Promise occurrence not found",
      statusCode: 404,
    };
  }

  if (occurrence.status !== "MISSED") {
    return {
      error: "Only missed occurrences can be corrected",
      statusCode: 409,
    };
  }

  const result = await prisma.$transaction(async (tx) => {
    const updated = await tx.promiseOccurrence.updateMany({
      where: {
        id: occurrence.id,
        status: "MISSED",
      },
      data: {
        status: "FULFILLED",
        completedAt: now,
        correctionReason: correctionReason.trim(),
        correctedAt: now,
      },
    });

    if (updated.count !== 1) {
      return null;
    }

    await tx.promise.update({
      where: {
        id: occurrence.promiseId,
      },
      data: {
        fulfilledCount: {
          increment: 1,
        },
        ...(occurrence.promise.promiseType === "ONE_TIME" && {
          status: "FULFILLED",
          completedAt: now,
        }),
      },
    });

    return tx.promiseOccurrence.findUnique({
      where: {
        id: occurrence.id,
      },
    });
  });

  if (!result) {
    return {
      error: "This occurrence has already been corrected",
      statusCode: 409,
    };
  }

  return {
    occurrence: result,
  };
}


// ==========================================
// 6. UPDATE FUTURE DEADLINES
// ==========================================

async function updateFutureDeadlines(
  userId,
  promiseId,
  deadlineHour,
  deadlineMinute,
  gracePeriodMinutes,
  timeZone = "Africa/Lagos",
  now = new Date()
) {
  if (
    !Number.isInteger(deadlineHour) ||
    deadlineHour < 0 ||
    deadlineHour > 23
  ) {
    return {
      error: "deadlineHour must be between 0 and 23",
      statusCode: 400,
    };
  }

  if (
    !Number.isInteger(deadlineMinute) ||
    deadlineMinute < 0 ||
    deadlineMinute > 59
  ) {
    return {
      error: "deadlineMinute must be between 0 and 59",
      statusCode: 400,
    };
  }

  if (
    !Number.isInteger(gracePeriodMinutes) ||
    gracePeriodMinutes < 0
  ) {
    return {
      error: "gracePeriodMinutes must be zero or greater",
      statusCode: 400,
    };
  }

  if (!DateTime.now().setZone(timeZone).isValid) {
    return {
      error: "Invalid timezone provided",
      statusCode: 400,
    };
  }

  const promise = await prisma.promise.findFirst({
    where: {
      id: Number(promiseId),
      userId: Number(userId),
      status: { in: ACTIVE_STATUSES },
    },
  });

  if (!promise) {
    return {
      error: "Promise not found or no longer active",
      statusCode: 404,
    };
  }

  const result = await prisma.$transaction(async (tx) => {
    const updatedPromise = await tx.promise.update({
      where: {
        id: promise.id,
      },
      data: {
        dailyDeadlineHour: deadlineHour,
        dailyDeadlineMinute: deadlineMinute,
        gracePeriodMinutes,
        timeZone,
      },
    });

    const futureOccurrences = await tx.promiseOccurrence.findMany({
  where: {
    promiseId: promise.id,
    status: "PENDING",
    OR: [
      {
        deadlineAt: {
          gt: now,
        },
      },
      {
        deadlineAt: null,
        dueDate: {
          gt: now,
        },
      },
    ],
  },
});

    for (const occurrence of futureOccurrences) {
      const { deadlineAt, graceDeadline } =
        calculateOccurrenceDeadline(
          occurrence.dueDate,
          deadlineHour,
          deadlineMinute,
          gracePeriodMinutes,
          timeZone
        );

      await tx.promiseOccurrence.update({
        where: {
          id: occurrence.id,
        },
        data: {
          deadlineAt,
          graceDeadline,
        },
      });
    }

    return {
      promise: updatedPromise,
      updatedOccurrences: futureOccurrences.length,
    };
  });

  return result;
}


// ==========================================
// EXPORT FUNCTIONS
// ==========================================

module.exports = {
  generateOccurrenceDates,
  createPromiseOccurrences,
  reconcileMissedOccurrences,
  fulfillOccurrence,
  markOccurrenceMissed,
  correctMissedOccurrence,
  updateFutureDeadlines,
};

