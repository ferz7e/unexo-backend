import prisma from "../config/prisma";

// Obtiene solo datos básicos de una contribución (ID) por su ID
export const findContributionByIdLite = async (contributionId: number) => {
  return prisma.contribution.findUnique({
    where: { id: contributionId }, // Filtra por ID de la contribución
    select: { id: true }, // Selecciona únicamente el ID
  });
};
