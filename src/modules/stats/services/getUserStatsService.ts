import { getUserStats } from "../repositories/statsRepository";
import { GetUserStatsResponseDTO } from "../dtos/statsDtos";

export async function getUserStatsService(userId: number): Promise<GetUserStatsResponseDTO> {
  try {
    const stats = await getUserStats(userId); // Recupera stats del usuario desde la BD
    if (!stats) {
      throw { code: "GET_USER_STATS_FAILED", message: "Usuario no encontrado." }; // Manejo si el usuario no existe
    }

    // Mapear datos a DTO de salida
    return {
      points: stats.points,
      strikes: stats.strikes,
      contributionsUploaded: stats._count.contributions,
      contributionsSaved: stats._count.savedContributions,
      contributionsDownloaded: stats._count.downloads,
    };
  } catch (error: any) {
    // Propagar error específico si ya fue lanzado
    if (error.code === "GET_USER_STATS_FAILED") throw error;

    // Lanzar error genérico en caso de falla inesperada
    throw {
      code: "GET_USER_STATS_FAILED",
      message: "Error al obtener estadísticas del usuario.",
      originalError: error,
    };
  }
}
