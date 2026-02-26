import { Request, Response } from "express";
import deleteUserByAdminService from "../services/deleteUserByAdminService";
import { matchedData } from "express-validator";
import { User } from "../../../types/User";

export default async function deleteUserByAdminController(req: Request, res: Response) {
  // Obtiene el id del administrador autenticado
  const adminId = (req.user as User).id;

  // Obtiene el id del usuario a eliminar desde los params validados
  const { id: deletedUserId } = matchedData(req, { locations: ["params"] }) as { id: number };

  try {
    // Ejecuta el servicio que valida permisos y elimina al usuario
    await deleteUserByAdminService(adminId, deletedUserId);

    // Respuesta exitosa si el usuario fue eliminado correctamente
    return res.status(200).json({
      success: true,
      message: "Usuario eliminado exitosamente",
    });
  } catch (error: any) {
    // Manejo de errores según el código definido en el servicio
    switch (error.code) {
      case "USER_NOT_FOUND":
        return res.status(404).json({
          success: false,
          message: "No se encontró el usuario",
        });

      case "ADMIN_NOT_FOUND":
        return res.status(404).json({
          success: false,
          message: "No se encontró el administrador",
        });

      case "UNAUTHORIZED_USER_DELETE":
        return res.status(403).json({
          success: false,
          message: "No tienes permiso para eliminar este usuario",
        });

      case "DELETE_BANNED_USER_FAILED":
        return res.status(500).json({
          success: false,
          message: "No se pudo eliminar al usuario ni registrar el email baneado",
        });

      case "EMAIL_SERVICE_FAILED":
        return res.status(500).json({
          success: false,
          message: "No se pudo enviar el email",
        });

      default:
        // Log del error no contemplado para diagnóstico
        console.error("Error inesperado:", error);
        return res.status(500).json({
          success: false,
          message: "Error interno del servidor",
        });
    }
  }
}
