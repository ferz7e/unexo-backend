import prisma from "../config/prisma";

// Obtiene solo datos básicos de una contribución descargada por su ID
export const findDownloadContributionByIdLite = async (downloadId: number) => {
  return prisma.downloadContribution.findUnique({
    where: { id: downloadId }, // Filtra por ID de la contribución descargada
    select: { id: true }, // Selecciona únicamente el ID
  });
};
