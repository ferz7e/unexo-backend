import { findSavedContributionByIdByUser } from "../repositories/savedContributionsRepository";

export const getSavedContributionStatusService = async (userId: number, contributionId: number) => {
  // Verifica si el usuario ya guardó la contribución
  const existing = await findSavedContributionByIdByUser(userId, contributionId);

  // Lanza error si no se encuentra la contribución guardada
  if (!existing) {
    throw { code: "NOT_FOUND" };
  }

  // Retorna el estado de guardado y un mensaje apropiado
  return {
    isSaved: !!existing,
    message: existing ? "El aporte ya está guardado." : "El aporte no está guardado.",
  };
};
