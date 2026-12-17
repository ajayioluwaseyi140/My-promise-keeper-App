-- AlterTable
ALTER TABLE "UserToken" ALTER COLUMN "expiresAt" SET DEFAULT (now() + interval '1 hour');
