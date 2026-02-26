// DTO de entrada para paginación
export interface GetSavedContributionsQueryDTO {
  page?: string; // viene como string desde req.query
}
//dto de salida para las contribuciones guardadas que devuelve un array de contribuciones guardadas y datos asociados a la contribucion
export interface GetSavedContributionsResponseDTO {
  id: number; // ID del registro de contribución guardada
  userId: number; // ID del usuario que guardó la contribución
  contributionId: number; // ID de la contribución original
  savedAt: Date; // Fecha en que se guardó la contribución
  contribution: {
    title: string; // Título de la contribución
    description: string; // Descripción de la contribución
    status: "active" | "suspended" | "deleted"; // Estado actual de la contribución
    type: {
      name: string; // Tipo de contribución
    };
    user: {
      name: string; // Nombre del autor de la contribución
    };
  };
}
// listado de contribuciones guardadas con paginación
export type GetSavedContributionsResponseListDTO = {
  data: GetSavedContributionsResponseDTO[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};
