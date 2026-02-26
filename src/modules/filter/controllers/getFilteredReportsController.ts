import { Request, Response } from "express";
import { getFilteredReportsService } from "../services/getFilteredReportsService";
import { GetFilteredReportsDTO } from "../dtos/filterDtos";

export default async function getFilteredReportsController(req: Request, res: Response) {
  try {
    const query: GetFilteredReportsDTO = req.query; // Extrae parámetros de filtrado de la query
    const filteredReports = await getFilteredReportsService(query); // Obtiene reportes filtrados

    return res.status(200).json({
      success: true, // Indica éxito
      message: "Se recuperó la lista de reportes correctamente", // Mensaje de confirmación
      data: filteredReports, // Datos devueltos
    });
  } catch (error: any) {
    console.error("Error al recuperar la lista de reportes:", error); // Log del error

    if (error.code === "FILTER_REPORTS_RECOVERY_FAILED") {
      return res.status(500).json({
        success: false,
        message: "Error al recuperar la lista de reportes", // Error específico de recuperación
      });
    }

    return res.status(500).json({
      success: false,
      message: error.message || "Error interno del servidor", // Error genérico
    });
  }
}
