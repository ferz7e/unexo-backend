import { Request, Response, NextFunction } from "express";
import { getUserRoleById } from "../repository/getUserRoleById";
import { User } from "../types/User";

// Roles con permisos administrativos
const authorizedRoles = ["admin", "founder"];

export default async function checkIsAdmin(req: Request, res: Response, next: NextFunction) {
  try {
    // Obtiene el id del usuario autenticado desde la request
    const userId = (req.user as User)?.id;

    // Falla si no hay usuario autenticado
    if (!userId) {
      return res.status(401).json({ message: "Usuario no autenticado" });
    }

    // Recupera el rol del usuario desde la base de datos
    const userInDb = await getUserRoleById(userId);

    // Falla si el usuario no existe
    if (!userInDb) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }

    // Verifica si el rol está autorizado
    if (!authorizedRoles.includes(userInDb.role)) {
      return res.status(403).json({ message: "Acceso denegado: Rol no permitido" });
    }

    // Continúa si el usuario tiene permisos
    next();
  } catch (error) {
    // Manejo de errores inesperados
    console.error("Error en verificación de rol:", error);
    return res.status(500).json({ message: "Error interno del servidor" });
  }
}
