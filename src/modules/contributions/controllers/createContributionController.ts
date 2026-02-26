import { Request, Response } from "express";
import { User } from "../../../types/User";
import createContributionService from "../services/createContributionService";
import { CreateContributionDTO, CreateContributionResponseDTO } from "../dtos/contributionsDtos";

// Controlador para crear una contribución
export default async function createContributionController(req: Request<{}, {}, CreateContributionDTO>, res: Response) {
  const data = req.body;
  const userId: number = (req.user as User).id;

  try {
    const contributionId = await createContributionService(data, userId);
    const newContributionId: CreateContributionResponseDTO = { contributionId };

    return res.status(201).json({
      success: true,
      message: "Contribución creada con éxito",
      data: newContributionId,
    });
  } catch (error: any) {
    switch (error.code) {
      case "INVALID_URL":
        return res.status(400).json({
          success: false,
          message: "El enlace proporcionado no es válido",
        });

      case "NOT_PUBLIC":
        return res.status(403).json({
          success: false,
          message: "El enlace de Google Drive no es público",
        });

      case "PUBLIC_URL_CHECK_FAILED":
        return res.status(500).json({
          success: false,
          message: "Error al verificar el enlace de Google Drive",
        });

      case "CONTRIBUTION_URL_ALREADY_EXISTS":
        return res.status(400).json({
          success: false,
          message: "Ya existe una contribución con la misma URL",
        });

      default:
        console.error("Error no controlado en createContributionController:", error);
        return res.status(500).json({
          success: false,
          message: "Error interno del servidor",
        });
    }
  }
}
