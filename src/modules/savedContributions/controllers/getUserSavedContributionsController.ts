import { Request, Response } from "express";
import { getUserSavedContributionsService } from "../services/getUserSavedContributionsService";
import { User } from "../../../types/User";

export const getUserSavedContributionsController = async (req: Request, res: Response) => {
  try {
    // Usuario autenticado
    const userId = (req.user as User).id;

    // Query de paginación
    const { page } = req.query;

    // Service devuelve { data, meta }
    const savedContributions = await getUserSavedContributionsService(userId, page as string);

    return res.status(200).json({
      success: true,
      message: "Contribuciones guardadas recuperadas exitosamente",
      data: savedContributions,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Se produjo un error interno del servidor",
    });
  }
};
