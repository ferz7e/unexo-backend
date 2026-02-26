import { getFilteredLogs } from "../repositories/filterRepository";
import { GetFilteredLogsDTO, GetFilteredLogsResponseListDTO } from "../dtos/filterDtos";

const LIMIT = 50; // cantidad fija de logs por página

// Servicio para obtener logs filtrados visibles para founder
export async function getFilteredFounderLogsService(
  query: GetFilteredLogsDTO
): Promise<GetFilteredLogsResponseListDTO> {
  try {
    const filters: any = {};

    // Filtrado por ID
    if (query.id) {
      const idNum = Number(query.id);
      if (!isNaN(idNum)) filters.id = idNum;
    }

    // Filtrado por tipo de log
    if (query.type) {
      filters.type = query.type;
    }

    // Normalizar página
    const page = Math.max(1, Number(query.page) || 1);
    const skip = (page - 1) * LIMIT;

    // Obtener logs filtrados desde el repositorio con paginación
    const { items, total } = await getFilteredLogs(filters, skip, LIMIT);

    // Mapear resultados a la forma esperada por el DTO
    const data = items.map((log) => ({
      id: log.id,
      type: log.type,
      userId: log.userId,
      adminId: log.adminId,
      isSystem: log.isSystem,
      createdAt: log.createdAt,
    }));

    // Retornar datos y metadata de paginación
    return {
      data,
      meta: {
        page,
        limit: LIMIT,
        total,
        totalPages: Math.ceil(total / LIMIT),
      },
    };
  } catch (error: any) {
    throw { code: "FILTER_RECOVERY_FAILED" };
  }
}
