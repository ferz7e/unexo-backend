import { Request, Response } from "express";
import { User } from "../../../types/User";
import updateNexopointsService from "../services/updateNexopointsService";
import { matchedData } from "express-validator";
import { UpdateNexopointsDTO } from "../dtos/userDtos";

export default async function updateNexopointsController(req: Request, res: Response): Promise<Response> {
  // Obtiene el id del usuario a actualizar desde los params validados
  const { id: userId } = matchedData(req, { locations: ["params"] }) as { id: number };

  // Obtiene la cantidad de puntos desde el body validado
  const { points } = matchedData(req, { locations: ["body"] }) as UpdateNexopointsDTO;

  // Obtiene el id del administrador autenticado
  const adminId = (req.user as User).id;

  try {
    // Ejecuta el servicio que actualiza los nexopoints del usuario
    await updateNexopointsService(userId, adminId, points);

    // Respuesta exitosa si la actualización fue correcta
    return res.status(200).json({
      success: true,
      message: "Se actualizaron los nexopoints correctamente",
    });
  } catch (error: any) {
    // Usuario objetivo inexistente
    if (error.code === "USER_NOT_FOUND") {
      return res.status(404).json({ success: false, message: "Usuario no encontrado" });
    }

    // Administrador inexistente
    if (error.code === "ADMIN_NOT_FOUND") {
      return res.status(404).json({ success: false, message: "Administrador no encontrado" });
    }

    // Falta de permisos para realizar la acción
    if (error.code === "UNAUTHORIZED") {
      return res.status(403).json({ success: false, message: "No autorizado" });
    }

    // Fallo al persistir la actualización de puntos
    if (error.code === "UPDATE_USER_NEXOPOINTS_FAILED") {
      return res.status(400).json({ success: false, message: "No se pudo actualizar los nexopoints" });
    }

    // Error genérico no controlado
    return res.status(500).json({ success: false, message: "Error interno del servidor" });
  }
}
