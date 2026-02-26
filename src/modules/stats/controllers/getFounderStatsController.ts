import { Request, Response } from "express";
import { getFounderStatsService } from "../services/getFounderStatsService";
import { GetFounderStatsResponseDTO } from "../dtos/statsDtos";

// Controlador para obtener estadísticas generales del founder
export const getFounderStatsController = async (req: Request, res: Response) => {
  try {
    // Llama al servicio para obtener las estadísticas
    const stats: GetFounderStatsResponseDTO = await getFounderStatsService.getStats();

    // Retorna las estadísticas con éxito
    return res.status(200).json({
      success: true,
      data: stats,
    });
  } catch (error) {
    // Loguea el error para debugging
    console.error(error);

    // Retorna 500 si ocurre un error
    return res.status(500).json({
      success: false,
      message: "Error al obtener estadísticas.",
    });
  }
};
