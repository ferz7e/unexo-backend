/*
  Warnings:

  - The values [USER_DELETED,USER_STRIKE,CONTRIBUTION_DELETED,OTHER] on the enum `LogType` will be removed. If these variants are still used in the database, this will fail.

*/
-- CreateEnum
CREATE TYPE "AdPage" AS ENUM ('register', 'login', 'landing', 'account', 'search', 'contribution', 'dashboard');

-- AlterEnum
BEGIN;
CREATE TYPE "LogType_new" AS ENUM ('userDeleted', 'userStrike', 'contributionDeleted', 'updateContributionStatus', 'other');
ALTER TABLE "Log" ALTER COLUMN "type" TYPE "LogType_new" USING ("type"::text::"LogType_new");
ALTER TYPE "LogType" RENAME TO "LogType_old";
ALTER TYPE "LogType_new" RENAME TO "LogType";
DROP TYPE "public"."LogType_old";
COMMIT;

-- DropForeignKey
ALTER TABLE "Log" DROP CONSTRAINT "Log_userId_fkey";

-- AlterTable
ALTER TABLE "Log" ALTER COLUMN "userId" DROP NOT NULL;

-- CreateTable
CREATE TABLE "Ad" (
    "id" SERIAL NOT NULL,
    "page" "AdPage" NOT NULL,
    "slot" VARCHAR(100) NOT NULL,
    "link" VARCHAR(500),
    "label" VARCHAR(255),
    "order" INTEGER NOT NULL DEFAULT 0,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Ad_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Ad_page_idx" ON "Ad"("page");

-- CreateIndex
CREATE UNIQUE INDEX "Ad_page_slot_key" ON "Ad"("page", "slot");

-- AddForeignKey
ALTER TABLE "Log" ADD CONSTRAINT "Log_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
