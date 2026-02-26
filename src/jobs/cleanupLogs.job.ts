import cron from "node-cron";
import prisma from "../config/prisma";

/**
 * Cleanup Logs Job
 *
 * - Se ejecuta el día 1 de cada mes a las 03:00 AM
 * - Elimina logs del sistema con más de 90 días de antigüedad
 *
 * Motivo:
 * Los logs crecen indefinidamente y no son críticos a largo plazo.
 * Se conserva un historial razonable sin impactar performance
 * ni tamaño de la base de datos.
 */
export const cleanupLogsJob = () => {
  // Día 1 de cada mes a las 03:00 AM
  cron.schedule("0 3 1 * *", async () => {
    try {
      const ninetyDaysAgo = new Date();
      ninetyDaysAgo.setDate(ninetyDaysAgo.getDate() - 90);

      const result = await prisma.log.deleteMany({
        where: {
          createdAt: {
            lt: ninetyDaysAgo,
          },
        },
      });

      console.log("[CRON] Logs deleted:", result.count);
    } catch (error) {
      console.error("[CRON] Error cleaning logs", error);
    }
  });
};
