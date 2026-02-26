import type { PrismaClient, Prisma } from "@prisma/client";
import prisma from "../../../config/prisma";

// Busca si un usuario ya descargó una contribución específica
export const findDownloadContributionByIdByUser = async (userId: number, contributionId: number) => {
  return prisma.downloadContribution.findFirst({
    where: { userId, contributionId }, // Filtra por usuario y contribución
    select: { id: true }, // Solo devuelve el ID si existe
  });
};

// Crea un registro de descarga de un usuario para una contribución usando transacción
export const createDownloadContributionWithTx = async (
  userId: number,
  contributionId: number,
  tx: PrismaClient | Prisma.TransactionClient = prisma, // Se permite pasar un cliente de transacción
) => {
  return tx.downloadContribution.create({
    data: { userId, contributionId }, // Inserta registro de descarga
  });
};

// Elimina una descarga usando el ID
export const deleteDownloadContribution = async (downloadId: number) => {
  return prisma.downloadContribution.deleteMany({
    where: { id: downloadId }, // Filtra por el ID de descarga
  });
};

// Recupera contribuciones descargadas por un usuario con paginación
export async function getUserDownloadedContributions(
  userId: number,
  skip: number,
  take: number,
): Promise<{ items: any[]; total: number }> {
  const [items, total] = await prisma.$transaction([
    prisma.downloadContribution.findMany({
      where: { userId },
      skip,
      take,
      orderBy: { downloadedAt: "desc" },
      select: {
        id: true,
        userId: true,
        contributionId: true,
        downloadedAt: true,
        contribution: {
          select: {
            title: true,
            description: true,
            url: true,
            status: true,
            type: { select: { name: true } },
            user: { select: { name: true, aliasCbu: true, cafesitoUrl: true } },
          },
        },
      },
    }),

    prisma.downloadContribution.count({
      where: { userId },
    }),
  ]);

  return { items, total };
}
