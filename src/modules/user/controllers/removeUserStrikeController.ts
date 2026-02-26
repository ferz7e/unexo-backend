import { Request, Response } from "express";
import { matchedData } from "express-validator";
import removeUserStrikeService from "../services/removeUserStrikeService";
import { User } from "../../../types/User";

export default async function removeUserStrikeController(req: Request, res: Response) {
  // Obtiene el id del usuario objetivo desde los params validados
  const { id: userId } = matchedData(req, { locations: ["params"] }) as { id: number };

  // Obtiene el id del administrador autenticado
  const adminId = (req.user as User).id;

  try {
    // Ejecuta el servicio que remueve un strike del usuario
    await removeUserStrikeService(userId, adminId);

    // Respuesta exitosa si el strike fue removido correctamente
    return res.status(200).json({
      success: true,
      message: "Strike removido correctamente",
    });
  } catch (error: any) {
    // Manejo de errores según el código definido en el servicio
    switch (error.code) {
      case "USER_NOT_FOUND":
        return res.status(404).json({
          success: false,
          message: "No se encontró el usuario",
        });

      case "NULL_USER_STRIKES":
        return res.status(400).json({
          success: false,
          message: "El usuario no tiene strikes para remover",
        });

      case "REMOVE_USER_STRIKE_FAILED":
        return res.status(500).json({
          success: false,
          message: "No se pudo remover el strike",
        });

      default:
        // Log del error no contemplado para diagnóstico
        console.error("Error no controlado en removeUserStrikeController:", error);
        return res.status(500).json({
          success: false,
          message: "Error interno del servidor.",
        });
    }
  }
}
