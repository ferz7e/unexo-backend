import { Request, Response } from "express";
import addAdminRoleService from "../services/addAdminRoleService";
import { UpdateRoleDTO } from "../dtos/userDtos";

export default async function addAdminRoleController(req: Request, res: Response) {
  // Extrae el email desde el body tipado
  const { email }: UpdateRoleDTO = req.body;

  try {
    // Ejecuta el servicio que asigna el rol de administrador
    await addAdminRoleService(email);

    // Respuesta exitosa si el rol se asignó correctamente
    return res.status(200).json({
      success: true,
      message: "Se agregó el rol de administrador correctamente",
    });
  } catch (error: any) {
    // Manejo de errores según el código definido en el servicio
    switch (error.code) {
      case "USER_NOT_FOUND":
        return res.status(404).json({
          success: false,
          message: "El usuario no existe",
        });

      case "UPDATE_ROLE_FAILED":
        return res.status(500).json({
          success: false,
          message: "No se pudo actualizar el rol del usuario",
        });

      default:
        return res.status(500).json({
          success: false,
          message: "Error interno del servidor",
        });
    }
  }
}
