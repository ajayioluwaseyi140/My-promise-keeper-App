-- CreateEnum
CREATE TYPE "PromiseType" AS ENUM ('ONE_TIME', 'CONTINUOUS');

-- CreateEnum
CREATE TYPE "RecurrenceFrequency" AS ENUM ('DAILY', 'WEEKLY', 'MONTHLY');

-- AlterTable
ALTER TABLE "promises" ADD COLUMN     "cancelledCount" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "fulfilledCount" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "promiseType" "PromiseType" NOT NULL DEFAULT 'ONE_TIME',
ADD COLUMN     "recurrenceFrequency" "RecurrenceFrequency";

-- CreateTable
CREATE TABLE "promise_occurrences" (
    "id" SERIAL NOT NULL,
    "promiseId" INTEGER NOT NULL,
    "dueDate" TIMESTAMP(3) NOT NULL,
    "status" "PromiseStatus" NOT NULL DEFAULT 'PENDING',
    "completedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "promise_occurrences_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "promise_occurrences_promiseId_status_idx" ON "promise_occurrences"("promiseId", "status");

-- CreateIndex
CREATE UNIQUE INDEX "promise_occurrences_promiseId_dueDate_key" ON "promise_occurrences"("promiseId", "dueDate");

-- AddForeignKey
ALTER TABLE "promise_occurrences" ADD CONSTRAINT "promise_occurrences_promiseId_fkey" FOREIGN KEY ("promiseId") REFERENCES "promises"("id") ON DELETE CASCADE ON UPDATE CASCADE;
