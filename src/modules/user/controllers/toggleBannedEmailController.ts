import { Request, Response } from "express";
import { matchedData } from "express-validator";
import toggleBannedEmailService from "../services/toggleBannedEmailService";
import { ToggleBannedEmailDTO } from "../dtos/userDtos";

export default async function toggleBannedEmailController(req: Request, res: Response) {
  // Obtiene el email desde el body validado
  const { email } = matchedData(req, { locations: ["body"] }) as ToggleBannedEmailDTO;

  try {
    // Ejecuta el servicio que agrega o remueve el email de la lista de baneados
    const result = await toggleBannedEmailService(email);

    // Respuesta exitosa indicando la acción realizada
    return res.status(200).json({
      success: true,
      message:
        result.action === "added" ? "Email agregado a la lista de baneados" : "Email removido de la lista de baneados",
    });
  } catch (error: any) {
    // Manejo de errores según el código definido en el servicio
    switch (error.code) {
      case "CANNOT_BAN_FOUNDER":
        return res.status(403).json({
          success: false,
          message: "No se puede banear al founder",
        });

      case "TOGGLE_BANNED_EMAIL_FAILED":
        return res.status(500).json({
          success: false,
          message: "No se pudo alternar el estado del email baneado",
        });

      default:
        // Captura cualquier otro error inesperado
        return res.status(500).json({
          success: false,
          message: error.message || "Error interno del servidor",
        });
    }
  }
}
