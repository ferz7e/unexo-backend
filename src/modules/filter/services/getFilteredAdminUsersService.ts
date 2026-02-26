import { getFilteredAdminUsers } from "../repositories/filterRepository";
import { GetFilteredAdminUserDTO, GetFilteredAdminUserResponseListDTO } from "../dtos/filterDtos";

const LIMIT = 50; // Cantidad de elementos por página fija

// Servicio para obtener usuarios filtrados para el panel de admin
export async function getFilteredAdminUsersService(
  query: GetFilteredAdminUserDTO
): Promise<GetFilteredAdminUserResponseListDTO> {
  try {
    const filters: any = {};

    // Filtrado por ID
    if (query.id) {
      const id = Number(query.id);
      if (!isNaN(id)) filters.id = id;
    }

    // Filtrado por strikes
    if (query.strikes) {
      const strikes = Number(query.strikes);
      if (!isNaN(strikes)) filters.strikes = strikes;
    }

    // Normalizar página
    const page = Math.max(1, Number(query.page) || 1);
    const skip = (page - 1) * LIMIT;

    // Obtener usuarios filtrados desde el repositorio con paginación
    const { items, total } = await getFilteredAdminUsers(filters, skip, LIMIT);

    // Mapear resultados a la forma esperada por el DTO
    const data = items.map((u) => ({
      id: u.id,
      name: u.name,
      email: u.email,
      role: u.role,
      strikes: u.strikes,
      points: u.points,
      _count: {
        contributions: u._count.contributions,
        likesOnContributions: u._count.likesOnContributions,
        downloads: u._count.downloads,
      },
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
    throw { code: "FILTER_USERS_RECOVERY_FAILED" };
  }
}
