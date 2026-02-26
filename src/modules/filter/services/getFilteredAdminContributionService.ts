import { getFilteredAdminContributions } from "../repositories/filterRepository";
import { GetFilteredAdminContributionsDTO, GetFilteredAdminContributionResponseListDTO } from "../dtos/filterDtos";

const LIMIT = 50; // Cantidad de elementos por página fija

// Servicio para obtener contribuciones filtradas para el panel de admin
export default async function getFilteredAdminContributionsService(
  query: GetFilteredAdminContributionsDTO
): Promise<GetFilteredAdminContributionResponseListDTO> {
  try {
    const filters: any = {}; // objeto de filtros a pasar al repositorio

    // Filtrado por ID
    if (query.id) {
      const id = Number(query.id);
      if (!isNaN(id)) filters.id = id;
    }

    // Filtrado por estado
    if (query.status) {
      filters.status = query.status;
    }

    // Normalizar página
    const page = Math.max(1, Number(query.page) || 1); // si no viene, page = 1
    const skip = (page - 1) * LIMIT; // calcular offset

    // Obtener contribuciones filtradas desde el repositorio con paginación
    const { items, total } = await getFilteredAdminContributions(filters, skip, LIMIT);

    // Mapear resultados a la forma esperada por el DTO
    const data = items.map((c) => ({
      id: c.id,
      title: c.title,
      description: c.description,
      url: c.url,
      status: c.status,
      user: { name: c.user.name, role: c.user.role },
      likesCount: c.likesCount,
      downloadsCount: c.downloads.length,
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
