import { Request, Response } from "express";
import resetPasswordService from "../services/resetPasswordService";
import { ResetPasswordDTO } from "../dtos/authDtos";

// Controlador responsable del restablecimiento de contraseña
export async function resetPasswordController(req: Request<{}, {}, ResetPasswordDTO>, res: Response) {
  // Extrae el token y la nueva contraseña desde el body tipado
  const data = req.body;
  const { token, newPassword } = data;

  try {
    // Ejecuta el caso de uso de restablecimiento de contraseña
    await resetPasswordService(token, newPassword);

    // Respuesta exitosa
    return res.status(200).json({
      success: true,
      message: "Se restablecio la nueva contraseña correctamente",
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
        console.error("Error interno del servidor:", error);
        return res.status(500).json({
          success: false,
          message: "Error interno del servidor",
        });
    }
  }
}
