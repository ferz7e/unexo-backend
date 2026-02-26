import { Request, Response } from "express";
import { GetFilteredLogsDTO, GetFilteredLogsResponseListDTO } from "../dtos/filterDtos";
import { getFilteredFounderLogsService } from "../services/getFilteredFounderLogsService";

export default async function getFilteredFounderLogsController(req: Request, res: Response) {
  try {
    const query = req.query as GetFilteredLogsDTO; // Cast de query params a DTO

    const filteredLogs: GetFilteredLogsResponseListDTO = await getFilteredFounderLogsService(query); // Obtiene logs filtrados

    return res.status(200).json({
      success: true, // Indica éxito
      data: filteredLogs, // Logs filtrados devueltos
    });
  } catch (error: any) {
    if (error.code === "FILTER_RECOVERY_FAILED") {
      return res.status(400).json({
        success: false,
        message: "Error al recuperar los logs filtrados", // Error específico de recuperación
      });
    }

    console.error("Error interno del servidor", error); // Log del error inesperado

    return res.status(500).json({
      success: false,
      message: "Error interno del servidor", // Error genérico
    });
  }
}
