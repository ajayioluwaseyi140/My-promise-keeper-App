-- AlterEnum
ALTER TYPE "PromiseStatus" ADD VALUE 'MISSED';

-- AlterTable
ALTER TABLE "promise_occurrences" ADD COLUMN     "deadlineAt" TIMESTAMP(3),
ADD COLUMN     "notes" TEXT,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- AlterTable
ALTER TABLE "promises" ADD COLUMN     "dailyDeadlineHour" INTEGER,
ADD COLUMN     "dailyDeadlineMinute" INTEGER,
ADD COLUMN     "endDate" TIMESTAMP(3),
ADD COLUMN     "gracePeriodMinutes" INTEGER NOT NULL DEFAULT 120,
ADD COLUMN     "startDate" TIMESTAMP(3);

-- CreateIndex
CREATE INDEX "promise_occurrences_status_deadlineAt_idx" ON "promise_occurrences"("status", "deadlineAt");
