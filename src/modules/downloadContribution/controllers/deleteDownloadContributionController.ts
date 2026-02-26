import { Request, Response } from "express";
import { deleteDownloadContributionService } from "../services/deleteDownloadContributionService";
import { matchedData } from "express-validator";

export const deleteDownloadContributionController = async (req: Request, res: Response) => {
  const { id: downloadId } = matchedData(req, { locations: ["params"] }) as { id: number }; // Extrae el ID de los parámetros

  try {
    await deleteDownloadContributionService(downloadId); // Llama al servicio para eliminar la descarga

    return res.status(200).json({
      success: true, // Indica éxito
      message: "Descarga removida correctamente", // Mensaje de confirmación
    });
  } catch (error: any) {
    switch (error.code) {
      case "NOT_FOUND":
        return res.status(404).json({
          success: false,
          message: "Descarga no encontrada", // Error si no existe
        });

      case "DELETE_DOWNLOAD_CONTRIBUTION_FAIL":
        return res.status(500).json({
          success: false,
          message: "No se pudo eliminar la descarga.", // Error específico de eliminación
        });

      default:
        return res.status(500).json({
          success: false,
          message: "Error interno del servidor", // Error genérico
        });
    }
  }
};
