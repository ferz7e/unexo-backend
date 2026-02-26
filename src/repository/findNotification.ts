import prisma from "../config/prisma";

// Busca una notificación por su ID
export default async function findNotification(notificationId: number) {
  return prisma.notification.findUnique({
    where: { id: notificationId }, // Filtra por ID de la notificación
  });
}
