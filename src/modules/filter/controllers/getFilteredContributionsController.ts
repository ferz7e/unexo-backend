import { Request, Response } from "express";
import getFilteredContributionsService from "../services/getFilteredContributionsService";
import { GetFilteredContributionsDTO, GetFilteredContributionResponseListDTO } from "../dtos/filterDtos";

export default async function getFilteredContributionsController(req: Request, res: Response) {
  try {
    const query: GetFilteredContributionsDTO = req.query;
    const filteredContribution: GetFilteredContributionResponseListDTO = await getFilteredContributionsService(query);

    return res.status(200).json({
      success: true,
      data: filteredContribution,
    });
  } catch (error: any) {
    switch (error.code) {
      case "FILTER_RECOVERY_FAILED":
        return res.status(400).json({
          success: false,
          message: "Error al recuperar las contribuciones filtradas",
        });
      default:
        console.error("Error interno del servidor", error);
        return res.status(500).json({
          success: false,
          message: "Error interno del servidor",
        });
    }
  }
}
