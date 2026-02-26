import { Request, Response } from "express";
import updatePasswordService from "../services/updatePasswordService";
import { User } from "../../../types/User";
import { UpdatePasswordDTO } from "../dtos/authDtos";

// Controlador responsable de actualizar la contraseña del usuario autenticado
export default async function updatePasswordController(req: Request<{}, {}, UpdatePasswordDTO>, res: Response) {
  // Extrae la nueva contraseña desde el body tipado
  const data = req.body;
  const { newPassword } = data;

  // Obtiene el usuario autenticado desde la request
  const user = req.user as User;
  const userId = user.id;

  try {
    // Ejecuta el caso de uso de actualización de contraseña
    await updatePasswordService(newPassword, userId);

    // Respuesta exitosa
    return res.status(200).json({
      success: true,
      message: "Contraseña actualizada con éxito",
    });
  } catch (error: any) {
    // Manejo de errores según código de dominio
    switch (error.code) {
      case "USER_NOT_FOUND":
        return res.status(404).json({
          success: false,
          message: "Usuario no encontrado",
        });

      case "NEW_PASSWORD_INVALID":
        return res.status(400).json({
          success: false,
          message: "La nueva contraseña no puede ser igual a la anterior",
        });

      case "HASHED_PASSWORD_FAILED":
        return res.status(500).json({
          success: false,
          message: "El endpoint fallo tratando de hashear la contraseña",
        });

      case "UPDATE_PASSWORD_FAIL":
        return res.status(500).json({
          success: false,
          message: "El endpoint fallo tratando actualizar la contraseña en base de datos",
        });

      default:
        console.error("Error interno en el servidor", error);
        return res.status(500).json({
          success: false,
          message: "Error interno del servidor",
        });
    }
  }
}
