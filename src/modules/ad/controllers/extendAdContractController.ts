import { Request, Response } from "express";
import { matchedData } from "express-validator";
import { extendAdContractService } from "../services/extendAdContractService";

export const extendAdContractController = async (req: Request, res: Response) => {
  const { id: adId } = matchedData(req, {
    locations: ["params"],
  }) as { id: number };

  try {
    await extendAdContractService(adId);

    return res.status(200).json({
      success: true,
      message: "El contrato fue extendido correctamente",
    });
  } catch (error: any) {
    switch (error.code) {
      case "AD_NOT_FOUND":
        return res.status(404).json({
          success: false,
          message: "El anuncio especificado no existe",
        });

      case "AD_CONTRACT_NOT_FOUND":
        return res.status(404).json({
          success: false,
          message: "El anuncio no tiene un contrato activo asociado",
        });

      case "AD_CONTRACT_NOT_ACTIVE":
        return res.status(409).json({
          success: false,
          message: "No se puede extender un contrato que no está activo",
        });

      case "ADVERTISER_NOT_FOUND":
        return res.status(404).json({
          success: false,
          message: "El anunciante asociado no existe",
        });

      case "EMAIL_SERVICE_FAILED":
        return res.status(200).json({
          success: true,
          message: "El contrato fue extendido correctamente, pero no se pudo enviar el email",
        });

      default:
        return res.status(500).json({
          success: false,
          message: "Error interno del servidor",
        });
    }
  }
};
