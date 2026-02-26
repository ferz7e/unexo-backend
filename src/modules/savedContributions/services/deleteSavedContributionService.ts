import { deleteSavedContribution } from "../repositories/savedContributionsRepository";
import { findSavedContributionByIdLite } from "../../../repository/findSavedContributionByIdLite";

export const deleteSavedContributionService = async (saveId: number) => {
  // Verifica si la contribución guardada existe
  const existing = await findSavedContributionByIdLite(saveId);
  // Lanza error si no existe
  if (!existing) {
    throw { code: "NOT_FOUND" };
  }
  try {
    // Elimina la contribución guardada
    await deleteSavedContribution(saveId);
  } catch (error: any) {
    // Lanza error específico si falla la eliminación
    throw { code: "DELETE_SAVED_CONTRIBUTION_FAIL" };
  }
};
