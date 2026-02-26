import { Request, Response } from "express";
import { deleteSavedContributionService } from "../services/deleteSavedContributionService";
import { matchedData } from "express-validator";

export const deleteSavedContributionController = async (req: Request, res: Response) => {
  // Extrae el ID de la contribución guardada desde los params validados
  const { id: saveId } = matchedData(req, { locations: ["params"] }) as { id: number };

  try {
    // Llama al servicio para eliminar la contribución guardada
    await deleteSavedContributionService(saveId);

    // Responde con éxito si la eliminación fue correcta
    return res.status(200).json({
      success: true,
      message: "Contribución guardada removida correctamente",
    });
  } catch (error: any) {
    // Maneja errores específicos según el código del error
    switch (error.code) {
      case "NOT_FOUND":
        // Retorna 404 si la contribución no existe
        return res.status(404).json({
          success: false,
          message: "Contribución guardada no encontrada",
        });

      case "DELETE_SAVED_CONTRIBUTION_FAIL":
        // Retorna 500 si hubo un fallo específico al eliminar
        return res.status(500).json({
          success: false,
          message: "No se pudo quitar de guardados la contribución.",
        });

      default:
        // Retorna 500 para cualquier otro error no previsto
        return res.status(500).json({
          success: false,
          message: "Error interno del servidor",
        });
    }
  }
};
