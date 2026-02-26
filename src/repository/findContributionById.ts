import prisma from "../config/prisma";

// Busca una contribución por su ID
export const findContributionById = async (contributionId: number) => {
  return prisma.contribution.findUnique({
    where: { id: contributionId }, // Filtra por ID de la contribución
  });
};
