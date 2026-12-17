/*
  Warnings:

  - You are about to drop the column `profileImage` on the `profiles` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "profiles" DROP COLUMN "profileImage",
ADD COLUMN     "avatar" TEXT;
