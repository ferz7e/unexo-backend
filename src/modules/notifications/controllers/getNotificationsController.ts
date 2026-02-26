import { Request, Response } from "express";
import { getNotificationService } from "../services/getNotificationService";
import { User } from "../../../types/User";
import { GetUserNotificationsListResponseDTO } from "../dtos/notificationDtos";

export default async function getNotificationController(req: Request, res: Response) {
  const userId = (req.user as User).id; // Obtener el ID del usuario desde la sesión

  try {
    // Llamada al service para obtener las notificaciones del usuario
    const notifications: GetUserNotificationsListResponseDTO = await getNotificationService(userId);

    return res.status(200).json({
      success: true,
      message: "Notificaciones del usuario recuperadas con éxito", // Mensaje de éxito
      data: notifications, // Datos de notificaciones
    });
  } catch (error: any) {
    console.error("Error al recuperar las notifiaciones del usuario:", error);

    // Manejo de error específico del service
    if (error.code === "NOTIFICATION_RECOVERY_FAILED") {
      return res.status(500).json({
        success: false,
        message: "Error al recuperar las notificaciones del usuario",
      });
    }

    // Error genérico de servidor
    return res.status(500).json({
      success: false,
      message: error.message || "Error interno del servidor",
    });
  }
}
