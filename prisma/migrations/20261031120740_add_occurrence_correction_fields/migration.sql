-- DropIndex
DROP INDEX "promise_occurrences_status_deadlineAt_idx";

-- AlterTable
ALTER TABLE "promise_occurrences" ADD COLUMN     "correctedAt" TIMESTAMP(3),
ADD COLUMN     "correctionReason" TEXT;

-- CreateIndex
CREATE INDEX "promise_occurrences_status_graceDeadline_idx" ON "promise_occurrences"("status", "graceDeadline");
