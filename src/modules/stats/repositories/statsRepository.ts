import prisma from "../../../config/prisma";

export const statsRepository = {
  // Usuarios
  countClients: () => prisma.user.count(), // Cuenta todos los usuarios (clientes)
  countUsers: () => prisma.user.count({ where: { role: "user" } }), // Cuenta solo usuarios con rol "user"
  countAdmins: () => prisma.user.count({ where: { role: "admin" } }), // Cuenta admins
  countFounders: () => prisma.user.count({ where: { role: "founder" } }), // Cuenta founders

  // Cuenta usuarios activos dentro de un período, considerando contribuciones, descargas o guardados
  countActiveUsersInPeriod: (from: Date, to: Date) =>
    prisma.user.count({
      where: {
        OR: [
          { contributions: { some: { createdAt: { gte: from, lte: to } } } }, // contribuciones en período
          { downloads: { some: { downloadedAt: { gte: from, lte: to } } } }, // descargas en período
          { savedContributions: { some: { savedAt: { gte: from, lte: to } } } }, // guardados en período
        ],
      },
    }),

  // Contribuciones
  countContributions: () => prisma.contribution.count(), // Total de contribuciones
  countActiveContributions: () => prisma.contribution.count({ where: { status: "active", isActive: true } }), // Solo activas
  countSuspendedContributions: () => prisma.contribution.count({ where: { status: "suspended" } }), // Suspendidas
  countDeletedContributions: () => prisma.contribution.count({ where: { status: "deleted" } }), // Eliminadas
  contributionsByFaculty: () => prisma.contribution.groupBy({ by: ["facultyId"], _count: { id: true } }), // Agrupadas por facultad
  contributionsByType: () => prisma.contribution.groupBy({ by: ["typeId"], _count: { id: true } }), // Agrupadas por tipo
  recentContributions: (from: Date) => prisma.contribution.count({ where: { createdAt: { gte: from } } }), // Recientes desde fecha

  // Descargas
  countDownloads: () => prisma.downloadContribution.count(), // Total de descargas
  downloadsInPeriod: (from: Date) => prisma.downloadContribution.count({ where: { downloadedAt: { gte: from } } }), // Descargas desde fecha

  // Reports
  countReports: () => prisma.report.count(), // Total de reportes
  countReportsPending: () => prisma.report.count({ where: { status: "pending" } }), // Pendientes
  countReportsReviewing: () => prisma.report.count({ where: { status: "reviewing" } }), // En revisión
  countReportsResolved: () => prisma.report.count({ where: { status: "resolved" } }), // Resueltos

  // Nuevos usuarios/contribuciones
  newUsersInPeriod: (from: Date) => prisma.user.count({ where: { registerDate: { gte: from } } }), // Nuevos usuarios desde fecha
  newContributionsInPeriod: (from: Date) => prisma.contribution.count({ where: { createdAt: { gte: from } } }), // Nuevas contribuciones desde fecha
};

// Recupera estadísticas individuales de un usuario
export async function getUserStats(userId: number) {
  return await prisma.user.findUnique({
    where: { id: userId },
    select: {
      points: true, // Puntos del usuario
      strikes: true, // Cantidad de strikes
      _count: {
        select: {
          contributions: true, // Contribuciones subidas
          savedContributions: true, // Contribuciones guardadas
          downloads: true, // Contribuciones descargadas
        },
      },
    },
  });
}
