import { Request, Response } from "express";
import { User } from "../../../types/User";
import { getAdminsService } from "../services/getAdminsService";

export default async function getAdminsController(req: Request, res: Response) {
  // Obtiene el usuario autenticado desde la request
  const user = req.user as User;
  const userId = user.id;

  try {
    // Ejecuta el caso de uso para recuperar administradores
    const admins = await getAdminsService(userId);

    // Respuesta exitosa con la lista obtenida
    return res.status(200).json({
      success: true,
      message: "Lista de administradores recuperada con éxito",
      data: admins,
    });
  } catch (error: any) {
    // Log de errores para diagnóstico
    console.error("Error al recuperar la lista de administradores:", error);

    // Usuario sin permisos suficientes
    if (error.code === "UNAUTHORIZED_FOUNDER") {
      return res.status(403).json({
        success: false,
        message: "No estás autorizado para obtener la lista de administradores",
      });
    }

    // Error durante la recuperación de datos
    if (error.code === "ADMINS_RECOVERY_FAILED") {
      return res.status(500).json({
        success: false,
        message: "No se pudo recuperar la lista de administradores",
      });
    }

    // Fallback para errores no controlados
    return res.status(500).json({
      success: false,
      message: error.message || "Error interno del servidor",
    });
  }
}
