import { getFilteredReports } from "../repositories/filterRepository";
import { GetFilteredReportsDTO, GetFilteredReportsResponseListDTO } from "../dtos/filterDtos";

const LIMIT = 50; // elementos por página fija

// Servicio para obtener reportes filtrados para el panel de admin
export async function getFilteredReportsService(
  query: GetFilteredReportsDTO
): Promise<GetFilteredReportsResponseListDTO> {
  try {
    const filters: any = {};

    // Filtrado por ID
    if (query.id) {
      const id = Number(query.id);
      if (!isNaN(id)) filters.id = id;
    }

    // Filtrado por contributionId
    if (query.contributionId) {
      const contributionId = Number(query.contributionId);
      if (!isNaN(contributionId)) filters.contributionId = contributionId;
    }

    // Filtrado por reason
    if (query.reason) {
      const reasonId = Number(query.reason);
      if (!isNaN(reasonId)) filters.reasonId = reasonId;
    }

    // Filtrado por estado
    if (query.reportStatus) {
      filters.status = query.reportStatus; // "pending" | "reviewing" | "resolved"
    }

    // Normalizar página
    const page = Math.max(1, Number(query.page) || 1);
    const skip = (page - 1) * LIMIT;

    // Llamada al repositorio con filtros + paginación
    const { items, total } = await getFilteredReports(filters, skip, LIMIT);

    // Mapear a DTO de salida
    const data = items.map((r) => ({
      id: r.id,
      reporterId: r.reporterId,
      userId: r.userId,
      contributionId: r.contributionId,
      reasonId: r.reasonId,
      description: r.description,
      status: r.status,
      createdAt: r.createdAt,
      userStrikes: r.user.strikes,
      contributionUrl: r.contribution.url,
      contributionStatus: r.contribution.status,
    }));

    return {
      data,
      meta: {
        page,
        limit: LIMIT,
        total,
        totalPages: Math.ceil(total / LIMIT),
      },
    };
  } catch {
    throw { code: "FILTER_REPORTS_RECOVERY_FAILED" };
  }
}
