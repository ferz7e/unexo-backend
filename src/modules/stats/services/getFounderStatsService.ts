import { statsRepository } from "../repositories/statsRepository";
import { GetFounderStatsResponseDTO } from "../dtos/statsDtos";

export const getFounderStatsService = {
  // Método para recuperar todos los stats del founder
  async getStats(): Promise<GetFounderStatsResponseDTO> {
    const now = new Date(); // Fecha actual
    const last7Days = new Date(now);
    last7Days.setDate(now.getDate() - 7); // Fecha de hace 7 días
    const last30Days = new Date(now);
    last30Days.setDate(now.getDate() - 30); // Fecha de hace 30 días

    // Ejecutar todas las queries en paralelo para optimizar tiempo de respuesta
    const [
      totalClients,
      totalUsers,
      totalAdmins,
      totalFounders,
      totalActiveUsers,
      totalContributions,
      totalActiveContributions,
      totalSuspendedContributions,
      totalDeletedContributions,
      contributionsByFacultyRaw,
      contributionsByTypeRaw,
      recentContributions7,
      recentContributions30,
      totalDownloads,
      downloadsLast7Days,
      downloadsLast30Days,
      totalReports,
      reportsPending,
      reportsReviewing,
      reportsResolved,
      newUsersLast7Days,
      newUsersLast30Days,
      newContributionsLast7Days,
      newContributionsLast30Days,
    ] = await Promise.all([
      statsRepository.countClients(), // Total de clientes
      statsRepository.countUsers(), // Total de usuarios
      statsRepository.countAdmins(), // Total de admins
      statsRepository.countFounders(), // Total de founders
      statsRepository.countActiveUsersInPeriod(last30Days, now), // Usuarios activos últimos 30 días
      statsRepository.countContributions(), // Total de contribuciones
      statsRepository.countActiveContributions(), // Contribuciones activas
      statsRepository.countSuspendedContributions(), // Contribuciones suspendidas
      statsRepository.countDeletedContributions(), // Contribuciones eliminadas
      statsRepository.contributionsByFaculty(), // Contribuciones agrupadas por facultad
      statsRepository.contributionsByType(), // Contribuciones agrupadas por tipo
      statsRepository.recentContributions(last7Days), // Contribuciones recientes últimos 7 días
      statsRepository.recentContributions(last30Days), // Contribuciones recientes últimos 30 días
      statsRepository.countDownloads(), // Total de descargas
      statsRepository.downloadsInPeriod(last7Days), // Descargas últimos 7 días
      statsRepository.downloadsInPeriod(last30Days), // Descargas últimos 30 días
      statsRepository.countReports(), // Total de reportes
      statsRepository.countReportsPending(), // Reportes pendientes
      statsRepository.countReportsReviewing(), // Reportes en revisión
      statsRepository.countReportsResolved(), // Reportes resueltos
      statsRepository.newUsersInPeriod(last7Days), // Nuevos usuarios últimos 7 días
      statsRepository.newUsersInPeriod(last30Days), // Nuevos usuarios últimos 30 días
      statsRepository.newContributionsInPeriod(last7Days), // Nuevas contribuciones últimos 7 días
      statsRepository.newContributionsInPeriod(last30Days), // Nuevas contribuciones últimos 30 días
    ]);

    // Mapear los resultados de agrupaciones para frontend
    const contributionsByFaculty = contributionsByFacultyRaw.map((item) => ({
      facultyId: item.facultyId,
      count: item._count.id,
    }));
    const contributionsByType = contributionsByTypeRaw.map((item) => ({
      typeId: item.typeId,
      count: item._count.id,
    }));

    return {
      users: {
        totalClients,
        totalUsers,
        totalAdmins,
        totalFounders,
        totalActiveUsers,
        newUsersLast7Days,
        newUsersLast30Days,
      },
      contributions: {
        totalContributions,
        totalActiveContributions,
        totalSuspendedContributions,
        totalDeletedContributions,
        contributionsByFaculty,
        contributionsByType,
        recentContributions7,
        recentContributions30,
        newContributionsLast7Days,
        newContributionsLast30Days,
      },
      downloads: {
        totalDownloads,
        downloadsLast7Days,
        downloadsLast30Days,
      },
      reports: {
        totalReports,
        reportsPending,
        reportsReviewing,
        reportsResolved,
      },
    };
  },
};
