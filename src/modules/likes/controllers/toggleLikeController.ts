import { Request, Response } from "express";
import { User } from "../../../types/User";
import { toggleLikeService } from "../services/toggleLikeService";

export default async function toggleLikeController(req: Request, res: Response) {
  // Obtener el ID de la contribución desde los parámetros
  const contributionId = parseInt(req.params.id, 10);

  // Obtener el ID del usuario desde el objeto user inyectado por el middleware de autenticación
  const userId = (req.user as User).id;

  try {
    // Ejecutar la acción de toggle (agregar o quitar like)
    const { action } = await toggleLikeService(contributionId, userId);

    // Responder según si se removió o agregó el like
    return res.status(action === "removed" ? 200 : 201).json({
      success: true,
      message:
        action === "removed"
          ? "SUCCESS: El like fue quitado y el contador actualizado."
          : "SUCCESS: El like fue agregado y el contador actualizado.",
    });
  } catch (error: any) {
    // Loguear el error para debugging
    console.error("Error en toggleLikeController:", error);

    // Manejo de errores específicos según el código
    switch (error.code) {
      case "LIKE_CONTRIBUTION_RECOVERY_FAILED":
        return res.status(404).json({ success: false, message: "No se encontró la contribución a verificar" });

      case "CREATE_LIKE_FAILED":
      case "REMOVE_LIKE_FAILED":
        return res.status(500).json({ success: false, message: "No se pudo modificar el like" });

      case "LIKE_COUNT_FAILED":
      case "UPDATE_LIKE_COUNT_FAILED":
        return res.status(500).json({ success: false, message: "Error al actualizar el contador de likes" });

      default:
        return res.status(500).json({ success: false, message: "ERROR interno del servidor" });
    }
  }
}
