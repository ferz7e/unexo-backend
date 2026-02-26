import cron from "node-cron";
import prisma from "../config/prisma";
import { sendMail } from "../services/mailService";

/**
 * Expire and Notify Contracts Job
 *
 * - Se ejecuta todos los días a las 03:00 AM
 * - Cambia el status de los contratos activos vencidos a "expired"
 * - Envía un aviso a los anunciantes cuyos contratos ya expiraron
 */
export const expireAndNotifyContractsJob = () => {
  cron.schedule("0 3 * * *", async () => {
    try {
      const now = new Date();

      // 1) Buscar contratos activos cuyo endDate ya pasó
      const expiredContracts = await prisma.adContract.findMany({
        where: {
          status: "active",
          endDate: {
            lt: now,
          },
        },
        include: {
          advertiser: true,
        },
      });

      if (expiredContracts.length === 0) {
        console.log("[CRON] No hay contratos que expirar hoy");
        return;
      }

      // 2) Actualizar el status a "expired"
      const expiredIds = expiredContracts.map((c) => c.id);
      await prisma.adContract.updateMany({
        where: {
          id: { in: expiredIds },
        },
        data: { status: "expired" },
      });

      console.log(`[CRON] ${expiredContracts.length} contratos marcados como expired`);

      // 3) Notificar a los anunciantes
      for (const contract of expiredContracts) {
        if (!contract.advertiser.email) continue;

        await sendMail({
          type: "expired-contract",
          email: contract.advertiser.email,
        });

        console.log(
          `[CRON] Email de contrato expirado enviado a ${contract.advertiser.email} (contract ${contract.id})`
        );
      }
    } catch (error) {
      console.error("[CRON] Error en expireAndNotifyContractsJob", error);
    }
  });
};
