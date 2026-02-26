import { Request, Response } from "express";
import { getFilteredAdminUsersService } from "../services/getFilteredAdminUsersService";
import { GetFilteredAdminUserDTO, GetFilteredAdminUserResponseListDTO } from "../dtos/filterDtos";

export default async function getFilteredAdminUsersController(req: Request, res: Response) {
  try {
    const query: GetFilteredAdminUserDTO = req.query; // Extrae parámetros de filtrado de la query
    const filteredUsers: GetFilteredAdminUserResponseListDTO = await getFilteredAdminUsersService(query); // Obtiene usuarios filtrados

    return res.status(200).json({
      success: true, // Indica éxito
      message: "Se recuperó la lista de usuarios correctamente", // Mensaje de confirmación
      data: filteredUsers, // Datos devueltos
    });
  } catch (error: any) {
    console.error("Error al recuperar la lista de usuarios:", error); // Log del error

    if (error.code === "FILTER_USERS_RECOVERY_FAILED") {
      return res.status(500).json({
        success: false,
        message: "Error al recuperar la lista de usuarios", // Error específico de recuperación
      });
    }

    return res.status(500).json({
      success: false,
      message: error.message || "Error interno del servidor", // Error genérico
    });
  }
}
