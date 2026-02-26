import prisma from "../config/prisma";

// Obtiene solo datos básicos de una contribución guardada por su ID (solo el ID)
export const findSavedContributionByIdLite = async (savedId: number) => {
  return prisma.savedContribution.findUnique({
    where: { id: savedId }, // Filtra por ID de la contribución guardada
    select: { id: true }, // Selecciona únicamente el ID
  });
};
