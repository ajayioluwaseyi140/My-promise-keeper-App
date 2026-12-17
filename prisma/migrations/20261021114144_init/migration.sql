/*
  Warnings:

  - You are about to drop the column `updateAt` on the `promises` table. All the data in the column will be lost.
  - Added the required column `updatedAt` to the `promises` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "PromiseStatus" AS ENUM ('PENDING', 'IN_PROGRESS', 'FULFILLED', 'CANCELLED');

-- CreateEnum
CREATE TYPE "PromisePriority" AS ENUM ('LOW', 'MEDIUM', 'HIGH');

-- AlterTable
ALTER TABLE "categories" ALTER COLUMN "description" DROP NOT NULL;

-- AlterTable
ALTER TABLE "promises" DROP COLUMN "updateAt",
ADD COLUMN     "completedAt" TIMESTAMP(3),
ADD COLUMN     "dueDate" TIMESTAMP(3),
ADD COLUMN     "notes" TEXT,
ADD COLUMN     "priority" "PromisePriority" NOT NULL DEFAULT 'MEDIUM',
ADD COLUMN     "status" "PromiseStatus" NOT NULL DEFAULT 'PENDING',
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL,
ALTER COLUMN "description" DROP NOT NULL;

-- CreateIndex
CREATE INDEX "promises_userId_status_idx" ON "promises"("userId", "status");

-- CreateIndex
CREATE INDEX "promises_userId_dueDate_idx" ON "promises"("userId", "dueDate");

-- CreateIndex
CREATE INDEX "promises_categoryId_idx" ON "promises"("categoryId");
