import { Request, Response } from "express";
import { getUserDownloadedContributionsService } from "../services/getUserDownloadContributionService";
import { User } from "../../../types/User";
import { GetDownloadedContributionsResponseListDTO } from "../dtos/downloadContributionDtos";

export const getUserDownloadedContributionsController = async (req: Request, res: Response) => {
  try {
    const user = req.user as User;
    const userId = user.id;

    const { page } = req.query;

    const result: GetDownloadedContributionsResponseListDTO = await getUserDownloadedContributionsService(
      userId,
      page as string
    );

    const message =
      result.data.length === 0
        ? "No se encontraron contribuciones descargadas para este usuario"
        : "Se recuperaron exitosamente las contribuciones descargadas del usuario";

    return res.status(200).json({
      success: true,
      message,
      data: result.data,
      meta: result.meta,
    });
  } catch (error: any) {
    console.error(error);

    if (error.code === "DOWNLOADED_CONTRIBUTION_RECOVERY_FAILED") {
      return res.status(500).json({
        success: false,
        message: "Error al recuperar las contribuciones descargadas del usuario",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Se produjo un error interno del servidor",
    });
  }
};
