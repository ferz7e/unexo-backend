import { Request, Response } from "express";
import { updateContributionService } from "../services/updateContributionService";
import { User } from "../../../types/User";
import { matchedData } from "express-validator";
import { UpdateContributionDTO, GetContributionResponseDTO } from "../dtos/contributionsDtos";

// Controlador encargado de actualizar una contribución de un usuario
export default async function updateContributionController(req: Request, res: Response) {
  // Obtenemos el ID de la contribución desde los parámetros validados
  const { id: contributionId } = matchedData(req, { locations: ["params"] }) as { id: number };

  // Obtenemos los datos de actualización del body y el ID del usuario autenticado
  const data: UpdateContributionDTO = req.body;
  const userId = (req.user as User).id;

  try {
    // Llamamos al servicio que realiza la actualización de la contribución
    const updatedContribution: GetContributionResponseDTO = await updateContributionService(
      data,
      contributionId,
      userId
    );

    // Respondemos con éxito y la contribución actualizada
    return res.status(200).json({
      success: true,
      message: "Contribución actualizada con éxito",
      data: updatedContribution,
    });
  } catch (error: any) {
    // Manejo de errores controlados según el código retornado por el service
    switch (error.code) {
      case "INVALID_URL":
        return res.status(400).json({
          success: false,
          message: "El enlace proporcionado no es válido.",
        });

      case "NOT_PUBLIC":
        return res.status(403).json({
          success: false,
          message: "El enlace de Google Drive no es público.",
        });

      case "PUBLIC_URL_CHECK_FAILED":
        return res.status(500).json({
          success: false,
          message: "Error al verificar el enlace de Google Drive.",
        });

      case "CONTRIBUTION_URL_ALREADY_EXISTS":
        return res.status(400).json({
          success: false,
          message: "Ya existe una contribución con la misma URL.",
        });

      case "CONTRIBUTION_NOT_FOUND":
        return res.status(404).json({
          success: false,
          message: "No se encontró la contribución o no te pertenece",
        });

      case "UNAUTHORIZED_CONTRIBUTION_EDIT":
        return res.status(403).json({
          success: false,
          message: "No tienes permiso para editar esta contribución",
        });

      case "CONTRIBUTION_UPDATE_FAILED":
        return res.status(500).json({
          success: false,
          message: "No se pudo actualizar la contribución",
        });

      // Cualquier otro error inesperado
      default:
        console.error("Error interno inesperado en updateContributionController:", error);
        return res.status(500).json({
          success: false,
          message: "Error interno del servidor",
        });
    }
  }
}
