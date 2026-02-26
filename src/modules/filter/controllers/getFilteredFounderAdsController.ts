import { Request, Response } from "express";
import { GetFilteredAdsDTO, GetFilteredAdsResponseListDTO } from "../dtos/filterDtos";
import { getFilteredFounderAdsService } from "../services/getFilteredFounderAdsService";

export default async function getFilteredFounderAdsController(req: Request, res: Response) {
  try {
    const query: GetFilteredAdsDTO = {
      id: req.query.id as string | undefined, // ID opcional de ad
      page: req.query.page as GetFilteredAdsDTO["page"], // Página de paginación
    };

    const filteredAds: GetFilteredAdsResponseListDTO = await getFilteredFounderAdsService(query); // Obtiene ads filtradas

    return res.status(200).json({
      success: true, // Indica éxito
      data: filteredAds, // Datos filtrados devueltos
    });
  } catch (error: any) {
    if (error.code === "ADS_RECOVERY_FAILED") {
      return res.status(400).json({
        success: false,
        message: "Error al recuperar las ads filtradas", // Error específico de recuperación
      });
    }

    console.error("Error interno del servidor", error); // Log del error inesperado

    return res.status(500).json({
      success: false,
      message: "Error interno del servidor", // Error genérico
    });
  }
}
