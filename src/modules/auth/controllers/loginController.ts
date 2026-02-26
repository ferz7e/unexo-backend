import loginService from "../services/loginService";
import { Request, Response } from "express";
import { LoginDTO } from "../dtos/authDtos";
import { SessionDataResponseDTO } from "../../../types/SessionData";

// Controlador responsable del inicio de sesión
export default async function loginController(req: Request<{}, {}, LoginDTO>, res: Response) {
  try {
    // Delegación de la autenticación al servicio de login
    const user = await loginService(req);

    // Normaliza la entidad usuario al DTO de sesión
    const userResponse = {
      id: user.id,
      name: user.name,
      email: user.email,
      profilePhoto: user.profilePhoto,
      role: user.role,
      points: user.points,
      strikes: user.strikes,
      aliasCbu: user.aliasCbu,
      cafesitoUrl: user.cafesitoUrl,
    } satisfies SessionDataResponseDTO;

    // Respuesta exitosa con los datos de sesión
    return res.status(200).json({
      success: true,
      message: "Se inició sesión correctamente",
      data: userResponse,
    });
  } catch (error: any) {
    // Log de errores durante el proceso de login
    console.error("Error al intentar iniciar sesión:", error);

    // Manejo de errores según código de dominio
    switch (error.code) {
      case "INVALID_CREDENTIALS":
        return res.status(401).json({
          success: false,
          message: "Email o contraseña incorrectos",
        });

      case "LOGIN_FAIL":
        return res.status(500).json({
          success: false,
          message: "Error al intentar iniciar sesión",
        });

      default:
        return res.status(500).json({
          success: false,
          message: "Error interno del servidor",
        });
    }
  }
}
