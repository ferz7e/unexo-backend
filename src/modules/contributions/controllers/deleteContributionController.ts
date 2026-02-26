import { Request, Response } from "express";
import deleteContributionService from "../services/deleteContributionService";
import { matchedData } from "express-validator";
import { User } from "../../../types/User";

// Controlador para eliminar una contribución
export default async function deleteContributionController(req: Request, res: Response) {
  // Obtenemos el ID de la contribución desde los params validados
  const { id: contributionId } = matchedData(req, { locations: ["params"] }) as { id: number };

  // Obtenemos ID y rol del usuario autenticado
  const userId = (req.user as User).id;
  const userRole = (req.user as User).role;

  try {
    // Llama al servicio que maneja la eliminación de la contribución
    await deleteContributionService(contributionId, userId, userRole);

    // Respuesta exitosa
    return res.status(200).json({
      success: true,
      message: "Contribución eliminada exitosamente",
    });
  } catch (error: any) {
    // Manejo de errores según código lanzado por el servicio
    switch (error.code) {
      case "CONTRIBUTION_NOT_FOUND":
        return res.status(404).json({
          success: false,
          message: "No se encontró la contribución o no te pertenece",
        });

      case "UNAUTHORIZED_CONTRIBUTION_DELETE":
        return res.status(403).json({
          success: false,
          message: "No tienes permiso para eliminar esta contribución",
        });

      case "USER_NOT_FOUND":
        return res.status(404).json({
          success: false,
          message: "El usuario asociado no existe",
        });

      case "INSUFFICIENT_POINTS":
        return res.status(400).json({
          success: false,
          message: "No tienes suficientes NexoPoints para realizar esta acción",
        });

      case "UPDATE_NEXOPOINTS_FAIL":
        return res.status(500).json({
          success: false,
          message: "No se pudieron actualizar los NexoPoints",
        });

      // Error inesperado o no controlado
      default:
        console.error("Error inesperado:", error);
        return res.status(500).json({
          success: false,
          message: "Error interno del servidor",
        });
    }
  }
}
