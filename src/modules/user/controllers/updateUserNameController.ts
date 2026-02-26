import { Request, Response } from "express";
import { User } from "../../../types/User";
import updateUserNameService from "../services/updateUserNameService";
import { UpdateUserNameDTO } from "../dtos/userDtos";

export default async function updateUserNameController(req: Request, res: Response): Promise<Response> {
  // Extrae el nuevo nombre del body de la request
  const { name }: UpdateUserNameDTO = req.body;

  // Obtiene el id del usuario autenticado desde req.user
  const userId: number = (req.user as User).id;

  try {
    // Ejecuta el servicio que actualiza el nombre del usuario
    const updatedUser = await updateUserNameService(userId, name);

    // Respuesta exitosa con los datos del usuario actualizado
    return res.status(200).json({
      success: true,
      message: "Se actualizó correctamente el nombre",
      data: updatedUser,
    });
  } catch (error: any) {
    // El usuario no existe en la base de datos
    if (error.code === "USER_NOT_FOUND") {
      return res.status(404).json({ success: false, message: "Usuario no encontrado" });
    }

    // Fallo al intentar persistir el cambio de nombre
    if (error.code === "UPDATE_USER_NAME_FAILED") {
      return res.status(400).json({ success: false, message: "No se pudo actualizar el nombre" });
    }

    // Error genérico no controlado
    return res.status(500).json({ success: false, message: "Error interno del servidor" });
  }
}
