import { Request, Response } from "express";
import { getContributionService } from "../services/getContributionsService";
import { User } from "../../../types/User";
import { GetContributionsQueryDTO } from "../dtos/contributionsDtos";

// Controlador para obtener las contribuciones del usuario autenticado
export default async function getContributionController(req: Request, res: Response) {
  try {
    // Usuario autenticado inyectado por middlewares
    const user = req.user as User;
    const userId = user.id;

    // Query tipada para paginación (page opcional)
    const query: GetContributionsQueryDTO = req.query;

    // Llamada al servicio con el ID del usuario y la página solicitada
    const contributions = await getContributionService(userId, query.page);

    // Respuesta exitosa con datos paginados
    return res.status(200).json({
      success: true,
      data: contributions,
    });
  } catch (error: any) {
    // Manejo de errores conocidos del dominio
    switch (error.code) {
      case "CONTRIBUTION_RECOVERY_FAILED":
        return res.status(400).json({
          success: false,
          message: "Error al recuperar las contribuciones del usuario",
        });

      // Error interno genérico
      default:
        console.error("Error interno del servidor", error);
        return res.status(500).json({
          success: false,
          message: "Error interno del servidor",
        });
    }
  }
}
