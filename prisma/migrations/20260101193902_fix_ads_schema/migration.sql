/*
  Warnings:

  - A unique constraint covering the columns `[currentAdContractId]` on the table `Ad` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "Ad_page_idx";

-- DropIndex
DROP INDEX "Ad_page_slot_idx";

-- AlterTable
ALTER TABLE "Ad" ADD COLUMN     "currentAdContractId" INTEGER,
ALTER COLUMN "imageDesktop" SET DATA TYPE TEXT,
ALTER COLUMN "imageMobile" SET DATA TYPE TEXT,
ALTER COLUMN "targetUrl" SET DATA TYPE TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "Ad_currentAdContractId_key" ON "Ad"("currentAdContractId");

-- AddForeignKey
ALTER TABLE "Ad" ADD CONSTRAINT "Ad_currentAdContractId_fkey" FOREIGN KEY ("currentAdContractId") REFERENCES "AdContract"("id") ON DELETE SET NULL ON UPDATE CASCADE;
