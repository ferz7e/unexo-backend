import { Request, Response } from "express";
import { registerService } from "../services/registerService";
import { RegisterDTO, RegisterResponseDTO } from "../dtos/authDtos";

// Controlador responsable del registro de usuarios
export async function registerController(req: Request<{}, {}, RegisterDTO>, res: Response) {
  // Extrae los datos de registro desde el body tipado
  const data = req.body;

  try {
    // Ejecuta el caso de uso de registro
    const userId = await registerService(data);
    const newUserId: RegisterResponseDTO = { id: userId };

    // Respuesta exitosa con el id del usuario creado
    return res.status(200).json({
      success: true,
      message: "Usuario creado con éxito",
      data: newUserId,
    });
  } catch (error: any) {
    // Manejo de errores de dominio y errores inesperados
    switch (error.code) {
      case "EMAIL_ALREADY_USED":
        return res.status(409).json({
          success: false,
          message: "Este email ya fue ocupado",
        });

      case "EMAIL_BANNED":
        return res.status(403).json({
          success: false,
          message: "Este email está bloqueado y no se puede registrar",
        });

      case "HASHED_PASSWORD_FAILED":
        return res.status(500).json({
          success: false,
          message: "El endpoint fallo tratando de hashear la contraseña",
        });

      case "CREATE_USER_FAILED":
        return res.status(500).json({
          success: false,
          message: "El endpoint fallo intentando crear el usuario",
        });

      case "EMAIL_SERVICE_FAILED":
        return res.status(500).json({
          success: false,
          message: "No se pudo enviar el email",
        });

      default:
        console.error("Error interno del servidor", error);
        return res.status(500).json({
          success: false,
          message: "Error interno en el servidor",
        });
    }
  }
}
