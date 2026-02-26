import { Request, Response } from "express";
import { User } from "../../../types/User";
import { matchedData } from "express-validator";
import { updateVisibilityNotificationService } from "../services/updateVisibilityNotificationService";

export default async function updateVisibilityNotificationController(req: Request, res: Response) {
  const { id: notificationId } = matchedData(req, { locations: ["params"] }) as { id: number }; // Extrae y valida el ID de la notificación de los params
  const userId = (req.user as User).id; // Obtiene el ID del usuario logueado

  try {
    // Llama al service para actualizar la visibilidad de la notificación
    await updateVisibilityNotificationService(notificationId, userId);

    return res.status(200).json({
      success: true,
      message: "Notificación actualizada", // Mensaje de éxito
    });
  } catch (error: any) {
    switch (error.code) {
      case "NOTIFICATION_NOT_FOUND":
        return res.status(400).json({
          success: false,
          message: "No se encontró la notificación", // Notificación no encontrada
        });

      case "UNAUTHORIZED":
        return res.status(403).json({
          success: false,
          message: "No tienes permiso para realizar esta acción", // Usuario no autorizado
        });

      case "NOTIFICATION_VISIBILITY_UPDATE_FAILED":
        return res.status(500).json({
          success: false,
          message: "Error al actualizar la visibilidad de la notificación", // Error al actualizar visibilidad
        });

      default:
        console.error("Error inesperado:", error); // Log de error inesperado
        return res.status(500).json({
          success: false,
          message: "Error interno del servidor", // Mensaje genérico de error
        });
    }
  }
}
