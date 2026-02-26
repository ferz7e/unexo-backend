// DTO de salida para la descarga de contribución
export interface downloadContributionResponseDTO {
  url: string; // URL del recurso descargado
}

// DTO de entrada para paginación
export interface GetDownloadedContributionsQueryDTO {
  page?: string; // viene como string desde req.query
}
// DTO de salida para las contribuciones descargadas con datos asociados
export interface GetDownloadedContributionsResponseDTO {
  id: number; // ID del registro de descarga
  userId: number; // ID del usuario que descargó
  contributionId: number; // ID de la contribución descargada
  downloadedAt: Date; // Fecha de descarga
  contribution: {
    title: string; // Título de la contribución
    description: string; // Descripción de la contribución
    url: string; // URL de la contribución
    status: "active" | "suspended" | "deleted"; // Estado de la contribución
    type: {
      name: string; // Nombre del tipo de contribución
    };
    user: {
      name: string; // Nombre del usuario que creó la contribución
    };
  };
}
export type GetDownloadedContributionsResponseListDTO = {
  data: GetDownloadedContributionsResponseDTO[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};
