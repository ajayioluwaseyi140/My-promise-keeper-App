const express = require("express");
const router = express.Router();

const prisma = require("../helper/prisma");
const authProtect = require("../middleware/auth");

const { DateTime } = require("luxon");

const {
  createPromiseOccurrences,
  reconcileMissedOccurrences,
  fulfillOccurrence,
  markOccurrenceMissed,
  correctMissedOccurrence,
  updateFutureDeadlines,
} = require("../helper/promiseLifecycle");

const PROMISE_TYPES = ["ONE_TIME", "CONTINUOUS"];
const RECURRENCE_FREQUENCIES = ["DAILY", "WEEKLY", "MONTHLY"];
const ACTIVE_STATUSES = ["PENDING", "IN_PROGRESS"];
const PROMISE_PRIORITIES = ["LOW", "MEDIUM", "HIGH"];


// ==========================================
// DATE AND VALIDATION HELPERS
// ==========================================

// Accepts YYYY-MM-DD and converts local midnight in the
// selected timezone into a UTC Date for Prisma storage.
function parseDate(value, timeZone) {
  if (!value) return null;

  if (
    typeof value !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(value)
  ) {
    return undefined;
  }

  const parsed = DateTime.fromISO(value, { zone: timeZone });

  if (!parsed.isValid || parsed.toISODate() !== value) {
    return undefined;
  }

  return parsed.startOf("day").toUTC().toJSDate();
}

function parseOptionalNumber(value) {
  if (value === undefined || value === null || value === "") {
    return null;
  }

  const parsed = Number(value);

  return Number.isFinite(parsed) ? parsed : undefined;
}

function isValidTimeZone(timeZone) {
  return DateTime.now().setZone(timeZone).isValid;
}


// ==========================================
// CREATE PROMISE
// ==========================================

router.post("/create", authProtect, async (req, res, next) => {
  try {
    const {
      title,
      fullName,
      gender,
      description,
      nextOfKin,
      address,
      categoryId,
      priority = "MEDIUM",
      promiseType = "ONE_TIME",
      recurrenceFrequency,
      startDate,
      endDate,
      dueDate,
      dailyDeadlineHour,
      dailyDeadlineMinute,
      gracePeriodMinutes = 120,
      timeZone = "Africa/Lagos",
      notes,
    } = req.body;

    const { sub } = req.user;

    // Validate timezone
    if (!isValidTimeZone(timeZone)) {
      return res.status(400).json({
        message: "A valid timeZone is required",
      });
    }

    // Validate promise type
    if (!PROMISE_TYPES.includes(promiseType)) {
      return res.status(400).json({
        message: "promiseType must be ONE_TIME or CONTINUOUS",
      });
    }

    // Validate priority
    if (!PROMISE_PRIORITIES.includes(priority)) {
      return res.status(400).json({
        message: "priority must be LOW, MEDIUM, or HIGH",
      });
    }

    // Validate recurrence frequency
    if (
      promiseType === "CONTINUOUS" &&
      !RECURRENCE_FREQUENCIES.includes(recurrenceFrequency)
    ) {
      return res.status(400).json({
        message: "A valid recurrence frequency is required",
      });
    }

    // Validate category ID
    const parsedCategoryId = Number(categoryId);

    if (
      !Number.isInteger(parsedCategoryId) ||
      parsedCategoryId <= 0
    ) {
      return res.status(400).json({
        message: "A valid categoryId is required",
      });
    }

    // Convert deadline values to numbers
    const parsedDeadlineHour = parseOptionalNumber(dailyDeadlineHour);
    const parsedDeadlineMinute = parseOptionalNumber(dailyDeadlineMinute);
    const parsedGracePeriodMinutes = Number(gracePeriodMinutes);

    // Deadline hour and minute must be supplied together
    if (
      (parsedDeadlineHour === null && parsedDeadlineMinute !== null) ||
      (parsedDeadlineHour !== null && parsedDeadlineMinute === null)
    ) {
      return res.status(400).json({
        message: "Deadline hour and minute must be supplied together",
      });
    }

    // Validate deadline hour
    if (
      parsedDeadlineHour !== null &&
      (
        parsedDeadlineHour === undefined ||
        !Number.isInteger(parsedDeadlineHour) ||
        parsedDeadlineHour < 0 ||
        parsedDeadlineHour > 23
      )
    ) {
      return res.status(400).json({
        message: "Deadline hour must be between 0 and 23",
      });
    }

    // Validate deadline minute
    if (
      parsedDeadlineMinute !== null &&
      (
        parsedDeadlineMinute === undefined ||
        !Number.isInteger(parsedDeadlineMinute) ||
        parsedDeadlineMinute < 0 ||
        parsedDeadlineMinute > 59
      )
    ) {
      return res.status(400).json({
        message: "Deadline minute must be between 0 and 59",
      });
    }

    // Validate grace period
    if (
      !Number.isInteger(parsedGracePeriodMinutes) ||
      parsedGracePeriodMinutes < 0
    ) {
      return res.status(400).json({
        message: "Grace period must be zero or greater",
      });
    }

    // Parse dates using the selected timezone
    const parsedStartDate = parseDate(startDate, timeZone);
    const parsedEndDate = parseDate(endDate, timeZone);
    const parsedDueDate = parseDate(dueDate, timeZone);

    if (
      (startDate && !parsedStartDate) ||
      (endDate && !parsedEndDate) ||
      (dueDate && !parsedDueDate)
    ) {
      return res.status(400).json({
        message: "One or more dates are invalid. Use YYYY-MM-DD format.",
      });
    }

    // Continuous promise validation
    if (promiseType === "CONTINUOUS") {
      if (!parsedStartDate || !parsedEndDate) {
        return res.status(400).json({
          message: "Start date and end date are required",
        });
      }

      if (parsedEndDate < parsedStartDate) {
        return res.status(400).json({
          message: "End date cannot be before start date",
        });
      }
    }

    // One-time promise validation
    if (promiseType === "ONE_TIME" && !parsedDueDate) {
      return res.status(400).json({
        message: "A due date is required for one-time promises",
      });
    }

    // Create promise and occurrences in one transaction
    const promise = await prisma.$transaction(async (tx) => {
      const newPromise = await tx.promise.create({
        data: {
          title,
          fullName,
          gender,
          description,
          nextOfKin: nextOfKin || null,
          address: address || null,

          status: "PENDING",
          priority,
          promiseType,

          recurrenceFrequency:
            promiseType === "CONTINUOUS"
              ? recurrenceFrequency
              : null,

          startDate:
            promiseType === "CONTINUOUS"
              ? parsedStartDate
              : null,

          endDate:
            promiseType === "CONTINUOUS"
              ? parsedEndDate
              : null,

          dueDate:
            promiseType === "ONE_TIME"
              ? parsedDueDate
              : null,

          dailyDeadlineHour: parsedDeadlineHour,
          dailyDeadlineMinute: parsedDeadlineMinute,
          gracePeriodMinutes: parsedGracePeriodMinutes,
          timeZone,
          notes: notes || null,

          categoryId: parsedCategoryId,
          userId: Number(sub),
        },
      });

      // Generate all individual occurrences
      await createPromiseOccurrences(tx, newPromise);

      return tx.promise.findUnique({
        where: { id: newPromise.id },
        include: {
          occurrences: {
            orderBy: { dueDate: "asc" },
          },
        },
      });
    });

    return res.status(201).json({
      message: "Promise created successfully",
      promise,
    });

  } catch (error) {
    next(error);
  }
});


// ==========================================
// COMPLETE INDIVIDUAL OCCURRENCE
// ==========================================

router.post(
  "/complete/:promiseId/:occurrenceId",
  authProtect,
  async (req, res, next) => {
    try {
      const { promiseId, occurrenceId } = req.params;
      const { sub } = req.user;

      const result = await fulfillOccurrence(
        sub,
        promiseId,
        occurrenceId
      );

      if (result.error) {
        return res.status(result.statusCode).json({
          message: result.error,
        });
      }

      return res.status(200).json({
        message: "Promise occurrence fulfilled successfully",
        occurrence: result.occurrence,
      });

    } catch (error) {
      next(error);
    }
  }
);


// ==========================================
// MANUALLY MARK OCCURRENCE AS MISSED
// ==========================================

router.post(
  "/miss/:promiseId/:occurrenceId",
  authProtect,
  async (req, res, next) => {
    try {
      const { promiseId, occurrenceId } = req.params;

      const result = await markOccurrenceMissed(
        req.user.sub,
        promiseId,
        occurrenceId
      );

      if (result.error) {
        return res.status(result.statusCode).json({
          message: result.error,
        });
      }

      return res.status(200).json({
        message: "Promise occurrence marked as missed",
        occurrence: result.occurrence,
      });

    } catch (error) {
      next(error);
    }
  }
);


// ==========================================
// CORRECT A MISSED OCCURRENCE
// ==========================================

router.put(
  "/correct/:promiseId/:occurrenceId",
  authProtect,
  async (req, res, next) => {
    try {
      const { promiseId, occurrenceId } = req.params;
      const { correctionReason } = req.body;

      const result = await correctMissedOccurrence(
        req.user.sub,
        promiseId,
        occurrenceId,
        correctionReason
      );

      if (result.error) {
        return res.status(result.statusCode).json({
          message: result.error,
        });
      }

      return res.status(200).json({
        message: "Missed occurrence corrected successfully",
        occurrence: result.occurrence,
      });

    } catch (error) {
      next(error);
    }
  }
);


// ==========================================
// UPDATE FUTURE DEADLINES
// ==========================================

router.put(
  "/update-deadline/:id",
  authProtect,
  async (req, res, next) => {
    try {
      const { id } = req.params;

      const {
        deadlineHour,
        deadlineMinute,
        gracePeriodMinutes,
        timeZone,
      } = req.body;

      const parsedId = Number(id);
      const parsedHour = parseOptionalNumber(deadlineHour);
      const parsedMinute = parseOptionalNumber(deadlineMinute);
      const parsedGrace = Number(gracePeriodMinutes);
      const selectedTimeZone = timeZone || "Africa/Lagos";

      if (!Number.isInteger(parsedId) || parsedId <= 0) {
        return res.status(400).json({
          message: "A valid promise ID is required",
        });
      }

      if (
        parsedHour === null ||
        parsedMinute === null ||
        parsedHour === undefined ||
        parsedMinute === undefined ||
        !Number.isInteger(parsedHour) ||
        parsedHour < 0 ||
        parsedHour > 23 ||
        !Number.isInteger(parsedMinute) ||
        parsedMinute < 0 ||
        parsedMinute > 59
      ) {
        return res.status(400).json({
          message: "A valid deadline hour and minute are required",
        });
      }

      if (!Number.isInteger(parsedGrace) || parsedGrace < 0) {
        return res.status(400).json({
          message: "Grace period must be zero or greater",
        });
      }

      if (!isValidTimeZone(selectedTimeZone)) {
        return res.status(400).json({
          message: "A valid timeZone is required",
        });
      }

      const result = await updateFutureDeadlines(
        req.user.sub,
        parsedId,
        parsedHour,
        parsedMinute,
        parsedGrace,
        selectedTimeZone
      );

      if (result.error) {
        return res.status(result.statusCode).json({
          message: result.error,
        });
      }

      return res.status(200).json({
        message: "Promise deadline updated successfully",
        ...result,
      });

    } catch (error) {
      next(error);
    }
  }
);


// ==========================================
// UPDATE PROMISE DETAILS
// ==========================================

router.put("/update", authProtect, async (req, res, next) => {
  try {
    const {
      title,
      fullName,
      gender,
      description,
      nextOfKin,
      address,
      promiseId,
      priority,
      notes,
    } = req.body;

    const { sub } = req.user;

    const parsedPromiseId = Number(promiseId);

    if (
      !Number.isInteger(parsedPromiseId) ||
      parsedPromiseId <= 0
    ) {
      return res.status(400).json({
        message: "A valid promiseId is required",
      });
    }

    if (
      priority !== undefined &&
      !PROMISE_PRIORITIES.includes(priority)
    ) {
      return res.status(400).json({
        message: "priority must be LOW, MEDIUM, or HIGH",
      });
    }

    const currentPromise = await prisma.promise.findFirst({
      where: {
        id: parsedPromiseId,
        userId: Number(sub),
        status: { in: ACTIVE_STATUSES },
      },
    });

    if (!currentPromise) {
      return res.status(404).json({
        message: "Promise not found or no longer active",
      });
    }

    const promise = await prisma.promise.update({
      where: {
        id: currentPromise.id,
      },
      data: {
        ...(title !== undefined && { title }),
        ...(fullName !== undefined && { fullName }),
        ...(gender !== undefined && { gender }),
        ...(description !== undefined && { description }),
        ...(nextOfKin !== undefined && { nextOfKin }),
        ...(address !== undefined && { address }),
        ...(priority !== undefined && { priority }),
        ...(notes !== undefined && { notes }),
      },
      include: {
        occurrences: {
          orderBy: { dueDate: "desc" },
        },
      },
    });

    return res.status(200).json({
      message: "Promise updated successfully",
      promise,
    });

  } catch (error) {
    next(error);
  }
});


// ==========================================
// GET ALL USER PROMISES
// ==========================================

router.get("/allPromises", authProtect, async (req, res, next) => {
  try {
    await reconcileMissedOccurrences();

    const allPromises = await prisma.promise.findMany({
      where: {
        userId: Number(req.user.sub),
      },
      include: {
        occurrences: {
          orderBy: { dueDate: "desc" },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return res.status(200).json({
      message: "All promises fetched successfully",
      allPromises,
    });

  } catch (error) {
    next(error);
  }
});


// ==========================================
// GET SINGLE PROMISE
// ==========================================

router.get("/single/:id", authProtect, async (req, res, next) => {
  try {
    await reconcileMissedOccurrences();

    const { id } = req.params;
    const { sub } = req.user;

    const parsedId = Number(id);

    if (!Number.isInteger(parsedId) || parsedId <= 0) {
      return res.status(400).json({
        message: "A valid promise ID is required",
      });
    }

    const promise = await prisma.promise.findFirst({
      where: {
        id: parsedId,
        userId: Number(sub),
      },
      include: {
        occurrences: {
          orderBy: { dueDate: "desc" },
        },
      },
    });

    if (!promise) {
      return res.status(404).json({
        message: "Promise not found",
      });
    }

    return res.status(200).json({
      message: "Promise fetched successfully",
      promise,
    });

  } catch (error) {
    next(error);
  }
});


// ==========================================
// DELETE PROMISE
// ==========================================

router.delete("/delete/:id", authProtect, async (req, res, next) => {
  try {
    const { id } = req.params;
    const { sub } = req.user;

    const parsedId = Number(id);

    if (!Number.isInteger(parsedId) || parsedId <= 0) {
      return res.status(400).json({
        message: "A valid promise ID is required",
      });
    }

    const promise = await prisma.promise.findFirst({
      where: {
        id: parsedId,
        userId: Number(sub),
      },
    });

    if (!promise) {
      return res.status(404).json({
        message: "Promise not found",
      });
    }

    await prisma.promise.delete({
      where: {
        id: promise.id,
      },
    });

    return res.status(200).json({
      message: `Promise "${promise.title}" deleted successfully`,
    });

  } catch (error) {
    next(error);
  }
});


module.exports = router;
