import { Request, Response } from "express";
import { getAdsService } from "../services/getAdsService";
import { GetAdsResponseListDTO } from "../dtos/adDtos";

export default async function getAdsController(req: Request, res: Response) {
  try {
    // Ejecuta el caso de uso para obtener la lista de ads
    const ads: GetAdsResponseListDTO = await getAdsService();

    // Respuesta exitosa con los datos obtenidos
    return res.status(200).json({
      success: true,
      data: ads,
    });
  } catch (error: any) {
    // Error controlado durante la recuperación de ads
    if (error.message === "ADS_RECOVERY_FAILED") {
      return res.status(500).json({
        success: false,
        message: "Error al recuperar las ads",
      });
    }

    // Error no controlado
    console.error("Error interno del servidor", error);

    return res.status(500).json({
      success: false,
      message: "Error interno del servidor",
    });
  }
}
