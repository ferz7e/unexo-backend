import prisma from "../../../config/prisma";
import { GetSavedContributionsResponseDTO } from "../dtos/savedContributionsDtos";

// Recupera contribuciones guardadas por un usuario con paginación
export async function getUserSavedContributions(
  userId: number,
  skip: number,
  take: number
): Promise<{ items: GetSavedContributionsResponseDTO[]; total: number }> {
  const [items, total] = await prisma.$transaction([
    prisma.savedContribution.findMany({
      where: { userId },
      skip,
      take,
      orderBy: { savedAt: "desc" },
      select: {
        id: true,
        userId: true,
        contributionId: true,
        savedAt: true,
        contribution: {
          select: {
            title: true,
            description: true,
            status: true,
            type: { select: { name: true } },
            user: { select: { name: true } },
          },
        },
      },
    }),

    prisma.savedContribution.count({
      where: { userId },
    }),
  ]);

  return { items, total };
}

// Busca el dueño de la contribución para validaciones
export const findContributionOwner = async (contributionId: number) => {
  return prisma.contribution.findUnique({
    where: { id: contributionId },
    select: { userId: true }, // Retorna solo el ID del autor
  });
};

// Verifica si un usuario ya guardó una contribución específica
export const findSavedContributionByIdByUser = async (userId: number, contributionId: number) => {
  return prisma.savedContribution.findFirst({
    where: { contributionId, userId },
  });
};

// Elimina un aporte guardado para el toggle (userId + contributionId)
export const toggleDeleteSavedContribution = async (userId: number, contributionId: number) => {
  return prisma.savedContribution.deleteMany({
    where: {
      userId,
      contributionId,
    },
  });
};

// Elimina un aporte guardado usando el ID de savedContribution
export const deleteSavedContribution = async (savedId: number) => {
  return prisma.savedContribution.deleteMany({
    where: { id: savedId },
  });
};

// Crea un nuevo registro de contribución guardada para toggle
export const toggleCreateSavedContribution = async (userId: number, contributionId: number) => {
  return prisma.savedContribution.create({
    data: {
      userId,
      contributionId,
    },
  });
};
