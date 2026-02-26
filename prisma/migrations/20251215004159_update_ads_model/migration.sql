/*
  Warnings:

  - You are about to drop the column `label` on the `Ad` table. All the data in the column will be lost.
  - You are about to drop the column `link` on the `Ad` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[page,slot,order]` on the table `Ad` will be added. If there are existing duplicate values, this will fail.
  - Changed the type of `slot` on the `Ad` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- CreateEnum
CREATE TYPE "AdSlot" AS ENUM ('sidebar', 'banner');

-- DropIndex
DROP INDEX "Ad_page_slot_key";

-- AlterTable
ALTER TABLE "Ad" DROP COLUMN "label",
DROP COLUMN "link",
ADD COLUMN     "imageDesktop" VARCHAR(500),
ADD COLUMN     "imageMobile" VARCHAR(500),
ADD COLUMN     "targetUrl" VARCHAR(500),
DROP COLUMN "slot",
ADD COLUMN     "slot" "AdSlot" NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Ad_page_slot_order_key" ON "Ad"("page", "slot", "order");
