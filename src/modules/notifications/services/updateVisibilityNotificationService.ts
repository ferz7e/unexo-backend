import findNotification from "../../../repository/findNotification";
import { updateIsreadNotification } from "../repositories/notificationRepository";

// Servicio que actualiza la visibilidad (marca como leída) de una notificación de un usuario
export async function updateVisibilityNotificationService(notificationId: number, userId: number) {
  // Verifica si la notificación existe en la base de datos
  const existing = await findNotification(notificationId);

  if (!existing) {
    // Lanza error si no existe la notificación
    throw { code: "NOTIFICATION_NOT_FOUND" };
  }

  // Verifica que la notificación pertenezca al usuario que intenta actualizarla
  if (existing.userId !== userId) {
    throw { code: "UNAUTHORIZED" };
  }

  try {
    // Marca la notificación como leída
    await updateIsreadNotification(notificationId);
  } catch (error) {
    // Lanza error con código custom si falla la actualización
    throw { code: "NOTIFICATION_VISIBILITY_UPDATE_FAILED", originalError: error };
  }
}
