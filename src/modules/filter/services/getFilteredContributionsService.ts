import { getFilteredContributions } from "../repositories/filterRepository";
import { GetFilteredContributionsDTO, GetFilteredContributionResponseListDTO } from "../dtos/filterDtos";

const LIMIT = 50; // items por página

// Servicio para obtener contribuciones filtradas visibles para el usuario/invitado
export default async function getFilteredContributionsService(
  query: GetFilteredContributionsDTO
): Promise<GetFilteredContributionResponseListDTO> {
  try {
    const filters: any = {};

    if (query.type) filters.typeId = Number(query.type);
    if (query.faculty) filters.facultyId = Number(query.faculty);
    if (query.degree) filters.degreeId = Number(query.degree);
    if (query.academicYear) filters.yearId = Number(query.academicYear);
    if (query.subject) filters.subjectId = Number(query.subject);

    // Normalizar página
    const page = Math.max(1, Number(query.page) || 1);
    const skip = (page - 1) * LIMIT;

    // Obtener contribuciones filtradas con paginación desde el repositorio
    const { items, total } = await getFilteredContributions(filters, skip, LIMIT);

    // Mapear resultados a la forma esperada por el DTO
    const data = items.map((c) => ({
      id: c.id,
      title: c.title,
      user: {
        name: c.user.name,
        profilePhoto: c.user.profilePhoto,
        role: c.user.role,
      },
      facultyId: c.facultyId,
      likesCount: c.likesCount,
      downloadsCount: c._count.downloads, // ya viene del repo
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
  } catch (error: any) {
    throw { code: "FILTER_RECOVERY_FAILED" };
  }
}
