import { Request, Response } from "express";
import { matchedData } from "express-validator";
import { User } from "../../../types/User";
import updateDonateDataService from "../services/updateDonateDataService";
import { UpdateDonateDataDTO } from "../dtos/monetizationDtos";

export default async function updateDonateDataController(req: Request<{}, {}, UpdateDonateDataDTO>, res: Response) {
  try {
    // Toma solo campos validados por express-validator.
    const data = matchedData(req, { locations: ["body"] }) as UpdateDonateDataDTO;
    const user = req.user as User | undefined;
    const userId = user?.id;

    // Defensa adicional por si el middleware de auth no adjunta usuario.
    if (!userId) {
      throw { code: "UNAUTHORIZED" };
    }

    const updatedUser = await updateDonateDataService(data, userId);

    return res.status(200).json({
      success: true,
      message: "Datos de donación actualizados con éxito",
      data: updatedUser,
    });
  } catch (error: any) {
    // Traduce códigos de dominio a respuestas HTTP consistentes.
    switch (error.code) {
      case "USER_NOT_FOUND":
        return res.status(404).json({
          success: false,
          message: "Usuario no encontrado",
        });

      case "UNAUTHORIZED":
        return res.status(401).json({
          success: false,
          message: "No autenticado",
        });

      case "EMPTY_DONATE_DATA":
        return res.status(400).json({
          success: false,
          message: "Debes enviar al menos un campo para actualizar",
        });

      case "INVALID_DONATE_DATA":
        return res.status(400).json({
          success: false,
          message: "Los datos de donación enviados no son válidos",
        });

      case "UPDATE_DONATE_DATA_FAIL":
        return res.status(500).json({
          success: false,
          message: "Error al actualizar los datos de donación",
        });

      default:
        console.error("Error interno en el servidor", error);
        return res.status(500).json({
          success: false,
          message: "Error interno del servidor",
        });
    }
  }
}
