import prisma from "../../../config/prisma";
import { CreateContributionDTO, UpdateContributionDTO, UpdateStatusContributionDTO } from "../dtos/contributionsDtos";
import type { PrismaClient, Prisma } from "@prisma/client";

// Busca si ya existe una contribución con la misma URL
// Devuelve solo el id si encuentra alguna coincidencia
export function findExistingUrl(url: string) {
  return prisma.contribution.findFirst({
    where: { url },
    select: { id: true },
  });
}

// Crea una nueva contribución asociada a un usuario
export function createContributionWithTx(
  data: CreateContributionDTO,
  userId: number,
  tx?: PrismaClient | Prisma.TransactionClient,
) {
  const client = tx ?? prisma;

  return client.contribution.create({
    data: {
      userId,
      title: data.title,
      description: data.description,
      url: data.url,
      typeId: data.typeId,
      facultyId: data.facultyId,
      degreeId: data.degreeId,
      yearId: data.yearId,
      subjectId: data.subjectId,
    },
  });
}

// Recupera una contribución por su id con todas sus relaciones
// Se usa para mostrar el detalle completo en la página de la contribución
export function getContributionById(contributionId: number) {
  return prisma.contribution.findUnique({
    where: { id: contributionId },
    include: {
      type: true,
      faculty: true,
      degree: true,
      academicYear: true,
      subject: true,
      user: true,
      _count: { select: { downloads: true } },
    },
  });
}
/* ============================================
  GET USER CONTRIBUTIONS
============================================ */

// Recupera todas las contribuciones de un usuario
// Devuelve solo los campos necesarios para listados
export async function getContributions(userId: number, skip: number, take: number) {
  const [items, total] = await prisma.$transaction([
    prisma.contribution.findMany({
      where: { userId },
      skip,
      take,
      select: {
        id: true,
        title: true,
        description: true,
        url: true,
        status: true,
        isActive: true,
        likesCount: true,
        createdAt: true,
        _count: { select: { downloads: true } },
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.contribution.count({
      where: { userId },
    }),
  ]);

  return { items, total };
}

// Actualiza una contribución existente con los nuevos datos
// Devuelve la contribución actualizada con el conteo de descargas
export function updateContribution(contributionId: number, data: UpdateContributionDTO) {
  return prisma.contribution.update({
    where: { id: contributionId },
    data: {
      title: data.title,
      description: data.description,
      isActive: data.isActive,
      url: data.url,
    },
    include: {
      _count: { select: { downloads: true } },
    },
  });
}

// Actualiza el status de una contribución existente
// Devuelve solo el userId asociado a la contribución
export function updateStatusContribution(contributionId: number, data: UpdateStatusContributionDTO) {
  return prisma.contribution.update({
    where: { id: contributionId },
    data: { status: data.status },
    select: { userId: true },
  });
}

// Elimina una contribución por id usando una transacción opcional
export function deleteContributionWithTx(contributionId: number, tx: PrismaClient | Prisma.TransactionClient = prisma) {
  return tx.contribution.delete({
    where: { id: contributionId },
  });
}
