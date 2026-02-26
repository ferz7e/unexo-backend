import prisma from "../config/prisma";

export interface CreateNotificationDTO {
  userId: number; // Usuario que recibirá la notificación
  notificationTypeId: number; // Tipo de notificación
  message: string; // Mensaje de la notificación
}

// Crea una notificación en la base de datos
export const createNotification = async (data: CreateNotificationDTO) => {
  await prisma.notification.create({
    data: {
      userId: data.userId, // Asigna el usuario receptor
      notificationTypeId: data.notificationTypeId, // Asigna el tipo de notificación
      message: data.message, // Mensaje de la notificación
    },
  });
};
