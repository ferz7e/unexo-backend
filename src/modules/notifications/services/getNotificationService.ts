import { getUnreadNotificationsByUserId } from "../repositories/notificationRepository";
import { GetUserNotificationsListResponseDTO } from "../dtos/notificationDtos";

// Servicio que recupera las notificaciones no leídas de un usuario
export async function getNotificationService(userId: number): Promise<GetUserNotificationsListResponseDTO> {
  try {
    // Llama al repositorio para obtener todas las notificaciones no leídas del usuario
    const notifications = await getUnreadNotificationsByUserId(userId);
    return notifications;
  } catch {
    // Lanza un error con código custom si falla la recuperación
    throw { code: "NOTIFICATION_RECOVERY_FAILED" };
  }
}
