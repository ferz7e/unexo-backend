import { getUserDownloadedContributions } from "../repositories/downloadContributionRepository";
import {
  GetDownloadedContributionsResponseDTO,
  GetDownloadedContributionsResponseListDTO,
} from "../dtos/downloadContributionDtos";

const LIMIT = 50; // items por página

export async function getUserDownloadedContributionsService(
  userId: number,
  pageQuery?: string,
): Promise<GetDownloadedContributionsResponseListDTO> {
  try {
    // Normalizar página
    const page = Math.max(1, Number(pageQuery) || 1);
    const skip = (page - 1) * LIMIT;

    // Repo con paginación
    const { items, total } = await getUserDownloadedContributions(userId, skip, LIMIT);

    // Mapeo exacto al DTO
    const data: GetDownloadedContributionsResponseDTO[] = items.map((item) => ({
      id: item.id,
      userId: item.userId,
      contributionId: item.contributionId,
      downloadedAt: item.downloadedAt,
      contribution: {
        title: item.contribution.title,
        description: item.contribution.description,
        url: item.contribution.url,
        status: item.contribution.status,
        type: {
          name: item.contribution.type.name,
        },
        user: {
          name: item.contribution.user.name,
          aliasCbu: item.contribution.user.aliasCbu,
          cafesitoUrl: item.contribution.user.cafesitoUrl,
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
    throw { code: "DOWNLOADED_CONTRIBUTION_RECOVERY_FAILED" };
  }
}
