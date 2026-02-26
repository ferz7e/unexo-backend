import { Request, Response } from "express";
import { matchedData } from "express-validator";
import { addAdContractService } from "../services/addAdContractService";
import { AddAdContractDTO } from "../dtos/adDtos";

export const addAdContractController = async (req: Request, res: Response) => {
  // Extrae el ID del anuncio desde los params validados
  const { id: adId } = matchedData(req, { locations: ["params"] }) as { id: number };
  // Extrae los datos del body
  const data: AddAdContractDTO = req.body;
  const advertiserId = data.advertiserId;
  const price = data.price;

  try {
    // Llama al servicio
    await addAdContractService(adId, advertiserId, price);

    // Responde con éxito si se creó el contrato correctamente
    return res.status(200).json({
      success: true,
      message: "Se agregó un nuevo contrato correctamente",
    });
  } catch (error: any) {
    switch (error.code) {
      case "AD_NOT_FOUND":
        return res.status(404).json({
          success: false,
          message: "El anuncio especificado no existe",
        });

      case "ADVERTISER_NOT_FOUND":
        return res.status(404).json({
          success: false,
          message: "El anunciante especificado no existe",
        });

      case "CREATE_CONTRACT_FAILED":
        return res.status(400).json({
          success: false,
          message: "Error al intentar crear el contrato",
        });

      default:
        return res.status(500).json({
          success: false,
          message: "Error interno del servidor",
        });
    }
  }
};
