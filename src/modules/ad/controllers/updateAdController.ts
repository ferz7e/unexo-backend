import { Request, Response } from "express";
import { matchedData } from "express-validator";
import { UpdateAdDTO } from "../dtos/adDtos";
import { updateAdService } from "../services/updateAdService";

// Controlador para actualizar un anuncio existente
export default async function updateAdController(req: Request, res: Response) {
  // Extrae y sanea el id del anuncio desde los params
  const { id: adId } = matchedData(req, {
    locations: ["params"],
  }) as { id: number };

  // Extrae y sanea los datos editables desde el body
  const data = matchedData(req, {
    locations: ["body"],
  }) as UpdateAdDTO;

  try {
    // Ejecuta el caso de uso de actualización
    await updateAdService(adId, data);

    // Respuesta exitosa
    return res.status(200).json({
      success: true,
      message: "Se editó la información del anuncio correctamente",
    });
  } catch (error: any) {
    // Manejo de errores de dominio y errores inesperados
    switch (error.code) {
      case "AD_UPDATE_FAILED":
        return res.status(400).json({
          success: false,
          message: "No se pudo editar el anuncio",
        });

      default:
        console.error("Error inesperado:", error);
        return res.status(500).json({
          success: false,
          message: "Error interno del servidor",
        });
    }
  }
}
