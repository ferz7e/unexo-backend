import { Request, Response } from "express";
import { matchedData } from "express-validator";
import { sendVerifyMailService } from "../services/sendVerifyMailService";

export default async function sendVerifyMailController(req: Request, res: Response) {
  // Extrae y sanea el id del usuario desde los params
  const { id: userId } = matchedData(req, { locations: ["params"] }) as { id: number };

  try {
    // Ejecuta el caso de uso de envío de mail de verificación
    await sendVerifyMailService(userId);

    // Respuesta exitosa
    return res.status(200).json({
      success: true,
      message: "Correo de verificación enviado correctamente",
    });
  } catch (error: any) {
    // Manejo de errores según código de dominio
    switch (error.code) {
      case "USER_NOT_FOUND":
        return res.status(404).json({
          success: false,
          message: "No se encontró el usuario asociado al id enviado",
        });

      case "NO_REGISTER_TOKEN":
        return res.status(400).json({
          success: false,
          message: "El usuario ya fue verificado previamente",
        });

      case "EMAIL_SERVICE_FAILED":
        return res.status(500).json({
          success: false,
          message: "No se pudo enviar el email",
        });

      default:
        console.error("Error interno:", error);
        return res.status(500).json({
          success: false,
          message: "Error interno del servidor",
        });
    }
  }
}
