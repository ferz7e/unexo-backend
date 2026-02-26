import logoutService from "../services/logoutService";
import { Request, Response } from "express";

export default async function logoutController(req: Request, res: Response) {
  try {
    // Ejecuta el cierre de sesión delegando la lógica al servicio
    await logoutService(req);

    // Respuesta exitosa
    return res.status(200).json({
      success: true,
      message: "Se cerró sesión correctamente",
    });
  } catch (error: any) {
    // Log de errores durante el logout
    console.error("Error al intentar cerrar sesión:", error);

    // Respuesta de error normalizada
    const message = error.code === "LOGOUT_FAIL" ? "Error al intentar cerrar sesión" : "Error interno del servidor";

    return res.status(500).json({
      success: false,
      message,
    });
  }
}
