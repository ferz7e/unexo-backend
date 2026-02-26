import { cleanupContributionsJob } from "./cleanupContributions.job";
import { cleanupNotificationsJob } from "./cleanupNotifications.job";
import { cleanupReportsJob } from "./cleanupReports.job";
import { cleanupLogsJob } from "./cleanupLogs.job";
import { notifyExpiringContractsJob } from "./notifyExpiringContracts.job";
import { expireAndNotifyContractsJob } from "./notifyExpiredContracts.job";

export const initJobs = () => {
  // Inicializa todos los jobs de limpieza al arrancar la aplicación.
  // IMPORTANTE: esta función debe ejecutarse una sola vez
  // (por ejemplo en app.ts o server.ts, nunca por request).

  // Limpia contribuciones marcadas como "deleted"
  cleanupContributionsJob();

  // Limpia notificaciones con más de 30 días
  cleanupNotificationsJob();

  // Limpia reportes en estado "resolved"
  cleanupReportsJob();

  // Limpia logs antiguos (más de 90 días)
  cleanupLogsJob();

  // Notifica a los anunciantes cuyos contratos expiran en 24-48 horas
  notifyExpiringContractsJob();

  // Notifica a los anunciantes cuyos contratos ya expiraron
  expireAndNotifyContractsJob();
};
