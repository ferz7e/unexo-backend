import { Request, Response } from "express";
import getSessionDataService from "../services/getSessionDataService";
import { SessionDataResponseDTO } from "../../../types/SessionData";
import { User } from "../../../types/User";

export const getSessionDataController = async (req: Request, res: Response) => {
  try {
    // Obtiene el usuario autenticado desde la sesión
    const user = req.user as User;
    const userId = user.id;

    // Ejecuta el caso de uso para recuperar los datos de sesión
    const sessionData: SessionDataResponseDTO = await getSessionDataService(userId);

    // Respuesta exitosa con los datos de sesión
    return res.status(200).json({
      success: true,
      message: "Datos obtendidos correctamente",
      data: sessionData,
    });
  } catch (error: any) {
    // Log y manejo de errores
    console.error("getSessionDataController error:", error);

    switch (error?.code) {
      case "USER_NOT_FOUND":
        return res.status(404).json({
          success: false,
          message: "Usuario no encontrado",
        });

      default:
        return res.status(500).json({
          success: false,
          message: "Error interno en el servidor",
        });
    }
  }
};

export default getSessionDataController;
