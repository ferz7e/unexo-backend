import cron from "node-cron";
import prisma from "../config/prisma";

/**
 * Cleanup Notifications Job
 *
 * - Se ejecuta todos los días a las 03:00 AM
 * - Elimina notificaciones con más de 30 días desde su creación
 *
 * Motivo:
 * Las notificaciones no requieren persistencia histórica.
 * Se mantiene la base liviana sin afectar funcionalidad.
 */
export const cleanupNotificationsJob = () => {
  // Todos los días a las 03:00 AM
  cron.schedule("0 3 * * *", async () => {
    try {
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

      const result = await prisma.notification.deleteMany({
        where: {
          createdAt: {
            lt: thirtyDaysAgo,
          },
        },
      });

      console.log("[CRON] Notifications deleted:", result.count);
    } catch (error) {
      console.error("[CRON] Error cleaning notifications", error);
    }
  });
};
