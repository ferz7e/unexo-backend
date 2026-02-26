import cron from "node-cron";
import prisma from "../config/prisma";
import { sendMail } from "../services/mailService";

/**
 * Notify Expiring Contracts Job
 *
 * - Se ejecuta todos los días a las 03:00 AM
 * - Envía un aviso a los anunciantes cuyos contratos expiran en 24-48 horas
 */
export const notifyExpiringContractsJob = () => {
  cron.schedule("0 3 * * *", async () => {
    try {
      const now = new Date();
      const in24Hours = new Date(now.getTime() + 24 * 60 * 60 * 1000);
      const in48Hours = new Date(now.getTime() + 48 * 60 * 60 * 1000);

      const contracts = await prisma.adContract.findMany({
        where: {
          status: "active",
          endDate: {
            gte: in24Hours,
            lte: in48Hours,
          },
        },
        include: {
          advertiser: true,
        },
      });

      for (const contract of contracts) {
        if (!contract.advertiser.email) continue;

        await sendMail({
          type: "expired-soon-contract",
          email: contract.advertiser.email,
          endDate: contract.endDate!,
        });

        console.log(
          `[CRON] Sent expiring soon email to advertiser ${contract.advertiser.email} for contract ${contract.id}`
        );
      }
    } catch (error) {
      console.error("[CRON] Error notifying expiring contracts", error);
    }
  });
};
