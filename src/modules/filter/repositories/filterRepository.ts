import prisma from "../../../config/prisma";
import { ContributionStatus } from "@prisma/client";
import { Prisma } from "@prisma/client";

/* ============================================
  CONTRIBUTIONS
============================================ */

// Recupera contribuciones filtradas con paginación
export async function getFilteredContributions(filters: any, skip: number, take: number) {
  const where: any = {
    ...filters,
    status: ContributionStatus.active,
  };

  // $transaction para traer items y total en paralelo
  const [items, total] = await prisma.$transaction([
    prisma.contribution.findMany({
      where,
      skip,
      take,
      select: {
        id: true,
        title: true,
        facultyId: true,
        likesCount: true,
        user: { select: { name: true, profilePhoto: true, role: true } },
        _count: { select: { downloads: true } }, // contar descargas
      },
      orderBy: [{ downloads: { _count: "desc" } }, { likesCount: "desc" }, { createdAt: "desc" }],
    }),
    prisma.contribution.count({ where }),
  ]);

  return { items, total };
}

/* ============================================
  CONTRIBUTIONS BY ADMIN
============================================ */

// Recupera contribuciones filtradas para admin con paginación
export async function getFilteredAdminContributions(filters: any, skip: number, take: number) {
  // Se hace transacción para obtener items y total
  const [items, total] = await prisma.$transaction([
    prisma.contribution.findMany({
      where: filters,
      skip,
      take,
      select: {
        id: true,
        title: true,
        description: true,
        url: true,
        status: true,
        user: { select: { name: true, role: true } },
        likesCount: true,
        downloads: { select: { id: true } },
      },
      orderBy: [{ downloads: { _count: "desc" } }, { likesCount: "desc" }, { createdAt: "desc" }],
    }),
    prisma.contribution.count({ where: filters }), // total para paginación
  ]);

  return { items, total };
}
/* ============================================
  USERS BY ADMIN
============================================ */

// Recupera usuarios filtrados para admin con paginación
export async function getFilteredAdminUsers(filters: any, skip: number, take: number) {
  // $transaction para traer items y total en paralelo
  const [items, total] = await prisma.$transaction([
    prisma.user.findMany({
      where: filters,
      skip,
      take,
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        strikes: true,
        points: true,
        _count: {
          select: {
            contributions: true,
            likesOnContributions: true,
            downloads: true,
          },
        },
      },
      orderBy: [
        { points: "desc" }, // ejemplo de ordenamiento, opcional
        { strikes: "asc" },
        { name: "asc" },
      ],
    }),
    prisma.user.count({ where: filters }), // total para paginación
  ]);

  return { items, total };
}

/* ============================================
  REPORTS
============================================ */

// Recupera reportes filtrados para admin con paginación
export async function getFilteredReports(filters: any, skip: number, take: number) {
  const [items, total] = await prisma.$transaction([
    prisma.report.findMany({
      where: filters,
      skip,
      take,
      orderBy: { createdAt: "desc" }, // más reciente primero
      select: {
        id: true,
        reporterId: true,
        userId: true,
        contributionId: true,
        reasonId: true,
        description: true,
        status: true,
        createdAt: true,
        user: {
          select: {
            strikes: true, // strikes del usuario reportado
          },
        },
        contribution: {
          select: {
            url: true,
            status: true, // estado de la contribución
          },
        },
      },
    }),
    prisma.report.count({ where: filters }), // total para paginación
  ]);

  return { items, total };
}

/* ============================================
  LOGS
============================================ */

// Recupera logs filtrados con paginación
export async function getFilteredLogs(filters: Prisma.LogWhereInput, skip: number, take: number) {
  const [items, total] = await prisma.$transaction([
    prisma.log.findMany({
      where: filters,
      skip,
      take,
      orderBy: { createdAt: "desc" }, // logs más recientes primero
      select: {
        id: true,
        type: true,
        userId: true,
        adminId: true,
        isSystem: true,
        createdAt: true,
      },
    }),
    prisma.log.count({ where: filters }), // total para paginación
  ]);

  return { items, total };
}

/* ============================================
  ADS
============================================ */

// Recupera ads filtradas según los filtros
export async function getFilteredAds(filters: any) {
  return prisma.ad.findMany({
    where: filters,
    orderBy: {
      id: "asc", // más recientes primero
    },
    select: {
      id: true,
      page: true,
      slot: true,
      order: true,
      imageDesktop: true,
      imageMobile: true,
      isActive: true,
      targetUrl: true,

      currentAdContract: {
        select: {
          id: true,
          advertiserId: true,
          startDate: true,
          endDate: true,
          status: true,
          price: true,
          clicks: true,

          advertiser: {
            select: {
              name: true,
              email: true,
              phone: true,
            },
          },
        },
      },
    },
  });
}
