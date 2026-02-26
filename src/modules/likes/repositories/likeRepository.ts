import prisma from "../../../config/prisma";

// Busca si existe un like en la base de datos
// Se usa para recuperar el estado del botón de like en la UI
export const findLikeContribution = async (userId: number, contributionId: number) => {
  return prisma.likeContribution.findUnique({
    where: {
      userId_contributionId: {
        userId,
        contributionId,
      },
    },
  });
};

// Agrega un like para un usuario en una contribución
export const createLikeContribution = async (userId: number, contributionId: number) => {
  return prisma.likeContribution.create({
    data: {
      userId,
      contributionId,
    },
  });
};

// Quita un like para un usuario en una contribución
export const deleteLikeContribution = async (userId: number, contributionId: number) => {
  return prisma.likeContribution.delete({
    where: {
      userId_contributionId: {
        userId,
        contributionId,
      },
    },
  });
};

// Cuenta la cantidad de likes de una contribución
export const countLikesByContribution = async (contributionId: number) => {
  return prisma.likeContribution.count({
    where: { contributionId },
  });
};

// Actualiza el contador de likes en la tabla de contribuciones
export const updateContributionLikesCount = async (contributionId: number, totalLikes: number) => {
  return prisma.contribution.update({
    where: { id: contributionId },
    data: { likesCount: totalLikes },
  });
};
