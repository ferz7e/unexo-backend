import { Request, Response } from "express";
import { savedContributionToggleService } from "../services/savedContributionToggleService";
import { User } from "../../../types/User";
import { matchedData } from "express-validator";

export const savedContributionToggleController = async (req: Request, res: Response) => {
  // Obtiene el ID del usuario autenticado desde req.user
  const userId = (req.user as User).id;

  // Extrae el ID de la contribución desde los params validados
  const { id: contributionId } = matchedData(req, { locations: ["params"] }) as { id: number };

  try {
    // Llama al servicio que maneja la lógica de toggle (guardar/remover)
    await savedContributionToggleService(userId, contributionId);

    // Responde con éxito si el toggle se realizó correctamente
    return res.status(200).json({
      success: true,
      message: "Contribución guardada o removida correctamente",
    });
  } catch (error: any) {
    // Maneja errores específicos según el código devuelto por el servicio
    switch (error.code) {
      // Contribución no encontrada en la base de datos
      case "NOT_FOUND":
        return res.status(404).json({
          success: false,
          message: "Contribución no encontrada",
        });

      // Usuario intenta guardar su propia contribución
      case "FORBIDDEN":
        return res.status(403).json({
          success: false,
          message: "No puedes guardar tus propios aportes",
        });

      // Falló al eliminar la contribución guardada
      case "DELETE_SAVED_CONTRIBUTION_FAIL":
        return res.status(500).json({
          success: false,
          message: "No se pudo quitar de guardados la contribución.",
        });

      // Falló al crear la contribución guardada
      case "CREATE_SAVED_CONTRIBUTION_FAIL":
        return res.status(500).json({
          success: false,
          message: "No se pudo guardar la contribución.",
        });

      // Cualquier otro error no previsto
      default:
        return res.status(500).json({
          success: false,
          message: "Error interno del servidor",
        });
    }
  }
};
