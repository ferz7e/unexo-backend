import { Request, Response } from "express";
import { matchedData } from "express-validator";
import { addClickService } from "../services/addClickService";

export const addClickController = async (req: Request, res: Response) => {
  // Extrae el ID del anuncio desde los params validados
  const { id: adId } = matchedData(req, { locations: ["params"] }) as { id: number };

  try {
    // Llama al servicio
    await addClickService(adId);

    // Responde con éxito si el click se añadio correctamente
    return res.status(200).json({
      success: true,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
    });
  }
};
