-- AlterTable
ALTER TABLE "promise_occurrences" ADD COLUMN     "graceDeadline" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "promises" ADD COLUMN     "timeZone" TEXT NOT NULL DEFAULT 'Africa/Lagos';
