import { Request, Response } from "express";
import { matchedData } from "express-validator";
import { updateStatusReportService } from "../services/updateStatusReportService";
import { User } from "../../../types/User";

export default async function updateStatusReportController(req: Request, res: Response) {
  // Obtenemos el ID del reporte desde los params validados
  const { id: reportId } = matchedData(req, { locations: ["params"] }) as { id: number };
  const data = req.body; // Datos para actualizar el reporte
  const adminId = (req.user as User).id; // ID del admin que realiza la actualización

  try {
    // Llamamos al servicio para actualizar el estado del reporte
    await updateStatusReportService(data, reportId, adminId);

    return res.status(200).json({
      success: true,
      message: "El reporte fue actualizado con éxito",
    });
  } catch (error: any) {
    // Manejo de errores según el código devuelto por el servicio
    switch (error.code) {
      case "REPORT_NOT_FOUND":
        return res.status(404).json({
          success: false,
          message: "No se encontró el reporte",
        });

      case "REPORT_UPDATE_FAILED":
        return res.status(500).json({
          success: false,
          message: "No se pudo actualizar el reporte",
        });

      default:
        // Log de error inesperado
        console.error("Error inesperado:", error);
        return res.status(500).json({
          success: false,
          message: "Error interno del servidor",
        });
    }
  }
}
