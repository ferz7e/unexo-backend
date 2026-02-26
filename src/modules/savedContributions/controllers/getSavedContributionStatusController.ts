import { Request, Response } from "express";
import { getSavedContributionStatusService } from "../services/getSavedContributionStatusService";
import { matchedData } from "express-validator";
import { User } from "../../../types/User";

export const getSavedContributionStatusController = async (req: Request, res: Response) => {
  try {
    // Obtiene el ID del usuario autenticado desde req.user
    const userId = (req.user as User).id;
    // Extrae el ID de la contribución desde los params validados
    const { id: contributionId } = matchedData(req, { locations: ["params"] }) as { id: number };

    // Llama al servicio para verificar si la contribución está guardada
    const { isSaved, message } = await getSavedContributionStatusService(userId, contributionId);

    // Retorna el estado de guardado con mensaje
    return res.status(200).json({
      success: true,
      message,
      data: isSaved,
    });
  } catch (error: any) {
    // Loguea el error para debugging
    console.error(error);
    // Manejo de errores específicos según código
    switch (error.code) {
      case "NOT_FOUND":
        // Retorna 404 si la contribución no existe
        return res.status(404).json({
          success: false,
          message: "Contribución guardada no encontrada",
        });
    }
    // Retorna 500 para errores no previstos
    return res.status(500).json({
      success: false,
      message: "Se produjo un error interno del servidor",
    });
  }
};
