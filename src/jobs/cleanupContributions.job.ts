import cron from "node-cron";
import prisma from "../config/prisma";

/**
 * Cleanup Contributions Job
 *
 * - Se ejecuta todos los domingos a las 03:00 AM
 * - Elimina definitivamente todas las contribuciones
 *   que estén en estado `deleted`
 *
 * Motivo:
 * No existe un campo que indique cuándo se cambió el estado,
 * por lo que se opta por una limpieza periódica simple
 * sin modificar el schema ni la lógica de negocio.
 */
export const cleanupContributionsJob = () => {
  // Domingos 03:00 AM
  cron.schedule("0 3 * * 0", async () => {
    try {
      const result = await prisma.contribution.deleteMany({
        where: {
          status: "deleted",
        },
      });

      console.log("[CRON] Contributions deleted:", result.count);
    } catch (error) {
      console.error("[CRON] Error cleaning contributions", error);
    }
  });
};
