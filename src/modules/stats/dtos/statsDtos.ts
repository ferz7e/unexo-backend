// DTO de salida para las estadísticas del founder
export interface GetFounderStatsResponseDTO {
  users: {
    totalClients: number; // Cantidad total de clientes
    totalUsers: number; // Cantidad total de usuarios
    totalAdmins: number; // Cantidad total de admins
    totalFounders: number; // Cantidad total de founders
    totalActiveUsers: number; // Usuarios activos actualmente
    newUsersLast7Days: number; // Nuevos usuarios en los últimos 7 días
    newUsersLast30Days: number; // Nuevos usuarios en los últimos 30 días
  };
  contributions: {
    totalContributions: number; // Total de contribuciones
    totalActiveContributions: number; // Contribuciones activas
    totalSuspendedContributions: number; // Contribuciones suspendidas
    totalDeletedContributions: number; // Contribuciones eliminadas
    contributionsByFaculty: { facultyId: number; count: number }[]; // Distribución por facultad
    contributionsByType: { typeId: number; count: number }[]; // Distribución por tipo
    recentContributions7: number; // Contribuciones recientes 7 días
    recentContributions30: number; // Contribuciones recientes 30 días
    newContributionsLast7Days: number; // Nuevas contribuciones últimos 7 días
    newContributionsLast30Days: number; // Nuevas contribuciones últimos 30 días
  };
  downloads: {
    totalDownloads: number; // Total de descargas
    downloadsLast7Days: number; // Descargas últimos 7 días
    downloadsLast30Days: number; // Descargas últimos 30 días
  };
  reports: {
    totalReports: number; // Total de reportes
    reportsPending: number; // Reportes pendientes
    reportsReviewing: number; // Reportes en revisión
    reportsResolved: number; // Reportes resueltos
  };
}

// DTO de salida para las estadísticas de un usuario
export interface GetUserStatsResponseDTO {
  points: number; // Puntos acumulados del usuario
  strikes: number; // Cantidad de strikes
  contributionsUploaded: number; // Contribuciones subidas
  contributionsSaved: number; // Contribuciones guardadas
  contributionsDownloaded: number; // Contribuciones descargadas
}
