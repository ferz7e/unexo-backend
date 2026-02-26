import { getUserSavedContributions } from "../repositories/savedContributionsRepository";
import { GetSavedContributionsResponseListDTO, GetSavedContributionsResponseDTO } from "../dtos/savedContributionsDtos";

const LIMIT = 50; // items por página

export async function getUserSavedContributionsService(
  userId: number,
  pageQuery?: string
): Promise<GetSavedContributionsResponseListDTO> {
  try {
    // Normalizar página
    const page = Math.max(1, Number(pageQuery) || 1);
    const skip = (page - 1) * LIMIT;

    // Obtener contribuciones guardadas con paginación
    const { items, total } = await getUserSavedContributions(userId, skip, LIMIT);

    // Mapear resultados al DTO de salida
    const data: GetSavedContributionsResponseDTO[] = items.map((item) => ({
      id: item.id,
      userId: item.userId,
      contributionId: item.contributionId,
      savedAt: item.savedAt,
      contribution: {
        title: item.contribution.title,
        description: item.contribution.description,
        status: item.contribution.status,
        type: {
          name: item.contribution.type.name,
        },
        user: {
          name: item.contribution.user.name,
        },
      },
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
    throw { code: "SAVED_CONTRIBUTIONS_RECOVERY_FAILED" };
  }
}
