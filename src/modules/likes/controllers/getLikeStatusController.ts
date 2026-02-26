import { Request, Response } from "express";
import { User } from "../../../types/User";
import { getLikeStatusService } from "../services/getLikeStatusService";

export default async function getLikeStatusController(req: Request, res: Response) {
  // Obtener el ID de la contribución desde los parámetros de la URL
  const contributionId = parseInt(req.params.id, 10);

  // Obtener el ID del usuario desde el objeto user inyectado por el middleware de autenticación
  const userId = (req.user as User).id;

  try {
    // Consultar el estado del like del usuario sobre la contribución
    const { bool } = await getLikeStatusService(contributionId, userId);

    // Devolver la respuesta con el estado del like
    return res.status(200).json({
      success: true,
      message: bool ? "El usuario ha dado like a la contribución" : "El usuario no ha dado like a la contribución",
      data: bool, // true o false según corresponda
    });
  } catch (error: any) {
    // Loguear el error para debugging
    console.error("Error al obtener el estado del like:", error);

    // Responder con error interno del servidor
    return res.status(500).json({
      success: false,
      message: "Error interno del servidor",
    });
  }
}
