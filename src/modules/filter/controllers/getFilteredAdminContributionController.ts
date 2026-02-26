import { Request, Response } from "express";
import getFilteredAdminContributionsService from "../services/getFilteredAdminContributionService";
import { GetFilteredAdminContributionsDTO, GetFilteredAdminContributionResponseListDTO } from "../dtos/filterDtos";

export default async function getFilteredAdminContributionsController(req: Request, res: Response) {
  try {
    const query: GetFilteredAdminContributionsDTO = req.query; // Extrae parámetros de filtrado de la query
    const filteredContribution: GetFilteredAdminContributionResponseListDTO =
      await getFilteredAdminContributionsService(query); // Obtiene contribuciones filtradas según la query

    return res.status(200).json({
      success: true, // Indica éxito
      data: filteredContribution, // Datos filtrados devueltos
    });
  } catch (error: any) {
    switch (error.code) {
      case "FILTER_RECOVERY_FAILED":
        return res.status(400).json({
          success: false,
          message: "Error al recuperar las contribuciones filtradas", // Error específico de recuperación
        });
      default:
        console.error("Error interno del servidor", error); // Log del error inesperado
        return res.status(500).json({
          success: false,
          message: "Error interno del servidor", // Error genérico
        });
    }
  }
}
