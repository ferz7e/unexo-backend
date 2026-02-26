import { Request, Response } from "express";
import { matchedData } from "express-validator";
import { updateStatusContributionService } from "../services/updateStatusContributionService";
import { UpdateStatusContributionDTO } from "../dtos/contributionsDtos";
import { User } from "../../../types/User";

// Controlador encargado de actualizar el estado de una contribución (solo por admin)
export default async function updateStatusContributionController(req: Request, res: Response) {
  // Obtenemos el ID de la contribución desde los parámetros validados
  const { id: contributionId } = matchedData(req, { locations: ["params"] }) as { id: number };

  // Obtenemos los datos de actualización del body validados
  const data = matchedData(req, { locations: ["body"] }) as UpdateStatusContributionDTO;

  // Obtenemos el ID del admin autenticado
  const adminId: number = (req.user as User).id;

  try {
    // Llamamos al service que realiza la actualización del estado
    await updateStatusContributionService(data, contributionId, adminId);

    // Respondemos con éxito
    return res.status(200).json({
      success: true,
      message: "Contribución actualizada con éxito",
    });
  } catch (error: any) {
    // Manejo de errores controlados según código retornado por el service
    switch (error.code) {
      case "CONTRIBUTION_NOT_FOUND":
        return res.status(404).json({
          success: false,
          message: "No se encontró la contribución",
        });

      case "ADMIN_NOT_FOUND":
        return res.status(404).json({
          success: false,
          message: "No se encontró el administrador",
        });

      case "UNAUTHORIZED":
        return res.status(403).json({
          success: false,
          message: "No tienes permisos para realizar esta acción",
        });

      case "CONTRIBUTION_UPDATE_FAILED":
        return res.status(500).json({
          success: false,
          message: "No se pudo actualizar la contribución",
        });

      // Cualquier otro error inesperado
      default:
        console.error("Error interno inesperado en updateStatusContributionController:", error);
        return res.status(500).json({
          success: false,
          message: "Error interno del servidor",
        });
    }
  }
}
