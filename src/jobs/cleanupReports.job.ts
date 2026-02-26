import cron from "node-cron";
import prisma from "../config/prisma";

/**
 * Cleanup Reports Job
 *
 * - Se ejecuta el día 1 de cada mes a las 03:00 AM
 * - Elimina todos los reportes con estado "resolved"
 *
 * Motivo:
 * No se almacena la fecha de resolución del reporte.
 * Para evitar modificar el schema y la lógica de dominio,
 * se limpia periódicamente todo lo ya resuelto.
 */
export const cleanupReportsJob = () => {
  // Día 1 de cada mes a las 03:00 AM
  cron.schedule("0 3 1 * *", async () => {
    try {
      const result = await prisma.report.deleteMany({
        where: {
          status: "resolved",
        },
      });

      console.log("[CRON] Reports deleted:", result.count);
    } catch (error) {
      console.error("[CRON] Error cleaning reports", error);
    }
  });
};
