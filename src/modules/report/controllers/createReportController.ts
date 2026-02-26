import { Request, Response } from "express";
import { User } from "../../../types/User";
import createReportService from "../services/createReportService";
import { CreateReportDTO } from "../dtos/reportDtos";

export default async function createReportController(req: Request<{}, {}, CreateReportDTO>, res: Response) {
  // Extraemos los datos del body de la request
  const { id: contributionId, description, reason: reasonId } = req.body;
  const reporterId = (req.user as User).id; // ID del usuario que reporta

  try {
    // Llamamos al servicio que crea el reporte
    await createReportService(contributionId, reporterId, description, reasonId);

    return res.status(201).json({
      success: true,
      message: "Contribución reportada con éxito",
    });
  } catch (error: any) {
    // Manejo de errores según código definido en el servicio
    switch (error.code) {
      case "CONTRIBUTION_NOT_FOUND":
        return res.status(404).json({
          success: false,
          message: "La contribución no existe.",
        });

      case "INVALID_REASON":
        return res.status(400).json({
          success: false,
          message: "El motivo de reporte no existe.",
        });

      case "CREATE_REPORT_FAILED":
        return res.status(500).json({
          success: false,
          message: "No se pudo crear el reporte.",
        });

      case "CANNOT_REPORT_FOUNDER":
        return res.status(403).json({
          success: false,
          message: "No se puede reportar a un founder.",
        });

      default:
        // Log de error inesperado
        console.error("Error no controlado en createReportController:", error);
        return res.status(500).json({
          success: false,
          message: "Error interno del servidor.",
        });
    }
  }
}
