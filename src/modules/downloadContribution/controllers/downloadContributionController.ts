import type { Request, Response } from "express";
import downloadContributionService from "../services/downloadContributionService";
import { User } from "../../../types/User";
import { matchedData } from "express-validator";
import { downloadContributionResponseDTO } from "../dtos/downloadContributionDtos";

export const downloadContributionController = async (req: Request, res: Response) => {
  const userId = (req.user as User).id; // Obtiene el ID del usuario autenticado
  const { id: contributionId } = matchedData(req, { locations: ["params"] }) as { id: number }; // Extrae el ID de la contribución

  try {
    const url = await downloadContributionService(userId, contributionId); // Registra la descarga y obtiene URL
    const downloadUrl: downloadContributionResponseDTO = { url }; // Prepara DTO de respuesta

    return res.status(200).json({
      success: true, // Indica éxito
      message: "Descarga registrada con éxito.", // Mensaje de confirmación
      data: downloadUrl, // URL de descarga
    });
  } catch (error: any) {
    switch (error.code) {
      case "ALREADY_DOWNLOADED":
        return res.status(400).json({ success: false, message: "Ya descargaste este aporte." });
      case "CONTRIBUTION_NOT_FOUND":
        return res.status(404).json({ success: false, message: "Aporte no encontrado." });
      case "CONTRIBUTION_INACTIVE":
        return res.status(403).json({ success: false, message: "Aporte inactivo" });
      case "CANNOT_DOWNLOAD_OWN_CONTRIBUTION":
        return res.status(400).json({ success: false, message: "No puedes descargar tu propio aporte." });
      case "CREATE_DOWNLOAD_FAILED":
        return res.status(500).json({ success: false, message: "Falló al registrar la descarga." });
      case "INSUFFICIENT_POINTS":
        return res.status(400).json({ success: false, message: "No tienes suficientes puntos para descargar." });
      case "USER_NOT_FOUND":
        return res.status(404).json({ success: false, message: "Usuario no encontrado al actualizar puntos." });
      case "UPDATE_NEXOPOINTS_FAIL":
        return res.status(500).json({ success: false, message: "Falló al actualizar NexoPoints." });
      default:
        console.error("Error inesperado:", error); // Log del error inesperado
        return res.status(500).json({ success: false, message: "Error interno del servidor." });
    }
  }
};
