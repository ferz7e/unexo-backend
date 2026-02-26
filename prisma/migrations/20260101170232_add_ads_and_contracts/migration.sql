-- CreateEnum
CREATE TYPE "AdContractStatus" AS ENUM ('pending', 'active', 'expired', 'canceled');

-- CreateTable
CREATE TABLE "AdContract" (
    "id" SERIAL NOT NULL,
    "adId" INTEGER NOT NULL,
    "advertiserId" INTEGER NOT NULL,
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3) NOT NULL,
    "status" "AdContractStatus" NOT NULL,
    "price" INTEGER NOT NULL,
    "currency" TEXT NOT NULL DEFAULT 'ARS',
    "clicks" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AdContract_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Advertiser" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(255) NOT NULL,
    "email" VARCHAR(255),
    "phone" VARCHAR(50),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Advertiser_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "AdContract_adId_idx" ON "AdContract"("adId");

-- CreateIndex
CREATE INDEX "AdContract_advertiserId_idx" ON "AdContract"("advertiserId");

-- CreateIndex
CREATE INDEX "AdContract_adId_status_idx" ON "AdContract"("adId", "status");

-- CreateIndex
CREATE INDEX "AdContract_status_startDate_endDate_idx" ON "AdContract"("status", "startDate", "endDate");

-- CreateIndex
CREATE INDEX "Advertiser_email_idx" ON "Advertiser"("email");

-- CreateIndex
CREATE INDEX "Ad_page_slot_idx" ON "Ad"("page", "slot");

-- AddForeignKey
ALTER TABLE "AdContract" ADD CONSTRAINT "AdContract_adId_fkey" FOREIGN KEY ("adId") REFERENCES "Ad"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AdContract" ADD CONSTRAINT "AdContract_advertiserId_fkey" FOREIGN KEY ("advertiserId") REFERENCES "Advertiser"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
