import { getContributionById } from "../repositories/contributionsRepository";

export default async function getContributionByIdService(
  contributionId: number, // ID de la contribución a obtener
  requesterRole: "guest" | "client" | "admin" | "founder", // Rol del usuario que solicita la contribución
) {
  const contribution = await getContributionById(contributionId); // Obtener contribución desde el repositorio

  if (!contribution) throw { code: "CONTRIBUTION_NOT_FOUND" }; // Error si no existe

  // Solo bloqueamos si el rol no es admin/founder
  const isRestricted =
    !contribution.isActive || contribution.status === "deleted" || contribution.status === "suspended"; // Determina si la contribución tiene acceso restringido

  if (isRestricted && requesterRole !== "admin" && requesterRole !== "founder") {
    throw { code: "CONTRIBUTION_NOT_ACCESSIBLE" }; // Error si no tiene permisos
  }

  // Mapeamos la contribución al DTO, usando `satisfies` para verificación de tipos en TS
  return {
    id: contribution.id, // ID de la contribución
    title: contribution.title, // Título
    description: contribution.description, // Descripción
    createdAt: contribution.createdAt, // Fecha de creación
    likesCount: contribution.likesCount, // Cantidad de likes
    downloadsCount: contribution._count.downloads, // Cantidad de descargas
    status: contribution.status, // Estado de la contribución
    type: { id: contribution.type.id, name: contribution.type.name }, // Tipo de contribución
    faculty: { id: contribution.faculty.id, name: contribution.faculty.name }, // Facultad
    degree: { id: contribution.degree.id, name: contribution.degree.name }, // Carrera
    academicYear: { id: contribution.academicYear.id, name: contribution.academicYear.name }, // Año académico
    subject: { id: contribution.subject.id, name: contribution.subject.name }, // Materia
    user: {
      id: contribution.user.id, // ID del usuario creador
      name: contribution.user.name, // Nombre del usuario
      profilePhoto: contribution.user.profilePhoto, // Foto de perfil
      role: contribution.user.role, // Rol del usuario
      aliasCbu: contribution.user.aliasCbu, // Alias CBU del usuario
      cafesitoUrl: contribution.user.cafesitoUrl, // URL de Cafecito del usuario
    },
  };
}
