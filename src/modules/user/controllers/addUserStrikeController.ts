import { Request, Response } from "express";
import { matchedData } from "express-validator";
import addUserStrikeService from "../services/addUserStrikeService";
import { User } from "../../../types/User";

export default async function addUserStrikeController(req: Request, res: Response) {
  // Obtiene el id del usuario objetivo desde los params validados
  const { id: userId } = matchedData(req, { locations: ["params"] }) as { id: number };

  // Obtiene el id del admin autenticado desde la sesión
  const adminId = (req.user as User).id;

  try {
    // Ejecuta el servicio que agrega el strike y maneja la lógica asociada
    const result = await addUserStrikeService(userId, adminId);

    // Si el usuario fue eliminado por alcanzar el límite de strikes
    if (result.deleted) {
      return res.status(200).json({
        success: true,
        message: "El usuario fue eliminado por acumulación de strikes.",
      });
    }

    // Caso normal: strike agregado sin eliminación
    return res.status(201).json({
      success: true,
      message: "Strike agregado correctamente",
    });
  } catch (error: any) {
    // Manejo de errores según el código retornado por el servicio
    switch (error.code) {
      case "USER_NOT_FOUND":
        return res.status(404).json({
          success: false,
          message: "No se encontró el usuario",
        });

      case "ADD_STRIKE_FAILED":
        return res.status(500).json({
          success: false,
          message: "No se pudo agregar el strike",
        });

      case "DELETE_BANNED_USER_FAILED":
        return res.status(500).json({
          success: false,
          message: "No se pudo eliminar al usuario ni registrar el email baneado",
        });

      case "CANNOT_STRIKE_ADMIN_OR_FOUNDER":
        return res.status(403).json({
          success: false,
          message: "No se pueden asignar strikes a administradores ni founders",
        });

      default:
        // Log del error no contemplado para diagnóstico
        console.error("Error no controlado en addUserStrikeController:", error);
        return res.status(500).json({
          success: false,
          message: "Error interno del servidor.",
        });
    }
  }
}
