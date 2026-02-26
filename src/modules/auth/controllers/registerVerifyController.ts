import { Request, Response } from "express";
import { RegisterVerifyDTO } from "../dtos/authDtos";
import { registerVerifyService } from "../services/registerVerifyService";
import { matchedData } from "express-validator";

export async function registerVerifyController(req: Request, res: Response) {
  // Extrae y sanea el id del usuario desde los params
  const { id: userId } = matchedData(req, { locations: ["params"] }) as { id: number };

  // Extrae el token de verificación desde el body
  const { token } = req.body as RegisterVerifyDTO;

  try {
    // Ejecuta el caso de uso de verificación de registro
    await registerVerifyService(userId, token);

    // Respuesta exitosa
    return res.status(200).json({
      success: true,
      message: "Usuario verificado con éxito",
    });
  } catch (error: any) {
    // Manejo de errores según código de dominio
    switch (error.code) {
      case "USER_NOT_FOUND":
        return res.status(404).json({
          success: false,
          message: "usuario no encontrado",
        });

      case "INVALID_TOKEN":
        return res.status(400).json({
          success: false,
          message: "No se encontro el usuario",
        });

      case "UPDATE_IS_VERIFIED_FAIL":
        return res.status(400).json({
          success: false,
          message: "El endpoint fallo a la hora de verificar el usaurio en bd",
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
