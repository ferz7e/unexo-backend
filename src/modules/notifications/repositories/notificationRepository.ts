import prisma from "../../../config/prisma";
import { GetUserNotificationsResponseDTO } from "../dtos/notificationDtos";

// Recupera una lista de notificaciones no leídas del usuario
export async function getUnreadNotificationsByUserId(userId: number): Promise<GetUserNotificationsResponseDTO[]> {
  return prisma.notification.findMany({
    where: {
      userId, // filtra por el usuario
      isRead: false, // solo notificaciones no leídas
    },
    orderBy: { createdAt: "desc" }, // ordena de más recientes a más antiguas
    select: {
      id: true, // ID de la notificación
      message: true, // mensaje de la notificación
      notificationTypeId: true, // tipo de notificación
      createdAt: true, // fecha de creación
    },
  });
}

// Marca la notificación como leída
export function updateIsreadNotification(notificationId: number) {
  return prisma.notification.update({
    where: { id: notificationId }, // identifica la notificación por ID
    data: { isRead: true }, // actualiza isRead a true
  });
}
