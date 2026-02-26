-- CreateEnum
CREATE TYPE "ContributionStatus" AS ENUM ('active', 'suspended', 'deleted');

-- AlterTable
ALTER TABLE "Contribution" ADD COLUMN     "status" "ContributionStatus" NOT NULL DEFAULT 'active';

-- CreateIndex
CREATE INDEX "Contribution_status_idx" ON "Contribution"("status");
