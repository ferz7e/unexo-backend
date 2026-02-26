import { Request, Response } from "express";
import getContributionByIdService from "../services/getContributionByIdService";
import { GetContributionsByIdResponseDTO } from "../dtos/contributionsDtos";
import { matchedData } from "express-validator";

// Controlador para obtener una contribución por su ID
export default async function getContributionByIdController(req: Request, res: Response) {
  // Obtenemos el ID de la contribución desde los params validados
  const { id: contributionId } = matchedData(req, { locations: ["params"] }) as { id: number };

  // Obtenemos el rol del usuario autenticado; si no hay usuario → "guest"
  const user = req.user as any;
  const clientRole: "guest" | "client" | "admin" | "founder" = user ? user.role : "guest";

  try {
    // Llamamos al servicio que devuelve la contribución con DTO mapeado
    const contribution: GetContributionsByIdResponseDTO = await getContributionByIdService(contributionId, clientRole);

    // Respondemos con éxito y los datos de la contribución
    return res.status(200).json({
      success: true,
      message: "Se recuperó correctamente la contribución",
      data: contribution,
    });
  } catch (error: any) {
    // Manejo de error cuando la contribución no existe
    if (error.code === "CONTRIBUTION_NOT_FOUND") {
      console.error("Error al recuperar la contribución:", error);
      return res.status(404).json({
        success: false,
        message: "No se encontró la contribución",
      });
    }

    // Error interno genérico
    console.error("Error interno:", error);
    return res.status(500).json({
      success: false,
      message: "Error interno del servidor",
    });
  }
}
