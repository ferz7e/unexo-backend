import {
  toggleDeleteSavedContribution,
  toggleCreateSavedContribution,
  findContributionOwner,
  findSavedContributionByIdByUser,
} from "../repositories/savedContributionsRepository";

export const savedContributionToggleService = async (userId: number, contributionId: number) => {
  // Obtiene el propietario de la contribución
  const contributionOwner = await findContributionOwner(contributionId);

  // Lanza error si la contribución no existe
  if (!contributionOwner) {
    throw { code: "NOT_FOUND", message: "Contribución no encontrada." };
  }

  // Lanza error si el usuario intenta guardar su propio aporte
  if (contributionOwner.userId === userId) {
    throw { code: "FORBIDDEN", message: "No puedes guardar tus propios aportes." };
  }

  // Verifica si el usuario ya guardó la contribución
  const existing = await findSavedContributionByIdByUser(userId, contributionId);

  if (existing) {
    // Si la contribución ya está guardada, eliminarla (toggle)
    try {
      await toggleDeleteSavedContribution(userId, contributionId);
    } catch (error: any) {
      // Error al eliminar la contribución guardada
      throw { code: "DELETE_SAVED_CONTRIBUTION_FAIL" };
    }
  } else {
    // Si no está guardada, crear el registro de guardado
    try {
      await toggleCreateSavedContribution(userId, contributionId);
    } catch (error: any) {
      // Error al crear la contribución guardada
      throw { code: "CREATE_SAVED_CONTRIBUTION_FAIL" };
    }
  }
};
