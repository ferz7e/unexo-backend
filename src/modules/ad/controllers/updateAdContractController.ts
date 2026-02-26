import { Request, Response } from "express";
import { matchedData } from "express-validator";
import { updateAdContractService } from "../services/updateAdContractService";
import { UpdateAdContractDTO } from "../dtos/adDtos";

// Controlador encargado de actualizar el contrato actual de un Ad
export const updateAdContractController = async (req: Request, res: Response) => {
  // Obtener y tipar el id del Ad desde los params validados
  const { id: adId } = matchedData(req, {
    locations: ["params"],
  }) as { id: number };

  // Obtener el payload ya validado por express-validator
  const data = matchedData(req, {
    locations: ["body"],
  }) as UpdateAdContractDTO;

  try {
    // Ejecutar la lógica de negocio
    const updatedContract = await updateAdContractService(adId, data);

    // Respuesta exitosa
    return res.status(200).json({
      success: true,
      message: "Contrato actualizado correctamente",
      data: updatedContract,
    });
  } catch (error: any) {
    // Mapeo de errores de dominio a HTTP
    switch (error.code) {
      case "AD_NOT_FOUND":
        return res.status(404).json({
          success: false,
          message: "El anuncio especificado no existe",
        });

      case "AD_CONTRACT_NOT_FOUND":
        return res.status(404).json({
          success: false,
          message: "El anuncio no tiene un contrato asociado",
        });

      case "ADVERTISER_NOT_FOUND":
        return res.status(404).json({
          success: false,
          message: "El anunciante asociado no existe",
        });

      case "AD_CONTRACT_UPDATE_FAILED":
        return res.status(400).json({
          success: false,
          message: "No se pudo actualizar el contrato",
        });

      case "EMAIL_SERVICE_FAILED":
        return res.status(500).json({
          success: false,
          message: "El contrato se actualizó, pero falló el envío del email",
        });

      default:
        return res.status(500).json({
          success: false,
          message: "Error interno del servidor",
        });
    }
  }
};
