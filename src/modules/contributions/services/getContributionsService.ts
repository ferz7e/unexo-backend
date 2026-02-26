import { getContributions } from "../repositories/contributionsRepository";
import { GetContributionsResponseListDTO } from "../dtos/contributionsDtos";

const LIMIT = 50; // items por página

export async function getContributionService(
  userId: number,
  pageQuery?: string
): Promise<GetContributionsResponseListDTO> {
  try {
    // Normalizar página
    const page = Math.max(1, Number(pageQuery) || 1);
    const skip = (page - 1) * LIMIT;

    // Obtener contribuciones del usuario con paginación
    const { items, total } = await getContributions(userId, skip, LIMIT);

    // Mapear resultados al DTO de salida
    const data = items.map((c: any) => ({
      id: c.id,
      title: c.title,
      description: c.description,
      url: c.url,
      status: c.status,
      isActive: c.isActive,
      likesCount: c.likesCount,
      createdAt: c.createdAt,
      downloadsCount: c._count.downloads,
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
    throw { code: "CONTRIBUTION_RECOVERY_FAILED" };
  }
}
