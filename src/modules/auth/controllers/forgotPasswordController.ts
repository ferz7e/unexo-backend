import { Response, Request } from "express";
import forgotPasswordService from "../services/forgotPasswordService";
import { ForgotPasswordDTO } from "../dtos/authDtos";

// Controlador para el flujo de recuperación de contraseña
export async function forgotPasswordController(req: Request<{}, {}, ForgotPasswordDTO>, res: Response) {
  // Extrae el email desde el body tipado
  const data = req.body;
  const email = data.email;

  try {
    // Ejecuta el caso de uso de recuperación de contraseña
    await forgotPasswordService(email);

    // Respuesta exitosa
    return res.status(200).json({
      success: true,
      message: "Email de restablecimiento enviado correctamente",
    });
  } catch (error: any) {
    // Manejo de errores de dominio y errores inesperados
    switch (error.code) {
      case "USER_NOT_FOUND":
        return res.status(404).json({
          success: false,
          message: "Usuario no encontrado",
        });

      case "ADD_RESET_TOKEN_TO_USER_FAIL":
        return res.status(500).json({
          success: false,
          message: "El endpoint fallo al intentar agregar el token en la base de datos",
        });

      case "EMAIL_SERVICE_FAILED":
        return res.status(500).json({
          success: false,
          message: "No se pudo enviar el email",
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
