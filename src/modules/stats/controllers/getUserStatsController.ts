import { Request, Response } from "express";
import { getUserStatsService } from "../services/getUserStatsService";
import { matchedData } from "express-validator";
import { GetUserStatsResponseDTO } from "../dtos/statsDtos";

// Controlador para obtener estadísticas de un usuario específico
export const getUserStatsController = async (req: Request, res: Response) => {
  try {
    // Extrae el ID del usuario desde los params validados
    const { id: userId } = matchedData(req, { locations: ["params"] }) as { id: number };

    // Llama al servicio para obtener las estadísticas del usuario
    const stats: GetUserStatsResponseDTO = await getUserStatsService(userId);

    // Retorna las estadísticas con éxito
    return res.status(200).json({
      success: true,
      data: stats,
    });
  } catch (error: any) {
    // Loguea el error para debugging
    console.error(error);

    // Retorna 500 con mensaje genérico o específico del error
    return res.status(500).json({
      success: false,
      message: error.message || "Error inesperado.",
    });
  }
};
