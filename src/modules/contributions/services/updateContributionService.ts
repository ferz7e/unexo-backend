import { updateContribution, findExistingUrl } from "../repositories/contributionsRepository";
import { UpdateContributionDTO } from "../dtos/contributionsDtos";
import { checkIsPublicLinkService } from "./checkIsPublicLinkService";
import { findContributionById } from "../../../repository/findContributionById";

export async function updateContributionService(
  data: UpdateContributionDTO, // DTO con los datos de la contribución a actualizar
  contributionId: number, // ID de la contribución a actualizar
  userId: number // ID del usuario que realiza la actualización
) {
  // Verificar si ya existe una contribución con la misma URL, si existe deberá ser la misma contribución que se está actualizando
  const existing = await findExistingUrl(data.url);
  if (existing && existing.id !== contributionId) {
    throw { code: "CONTRIBUTION_URL_ALREADY_EXISTS" }; // Error si otra contribución ya usa la URL
  }

  // Obtenemos la contribución desde el repositorio (solo campos necesarios)
  const currentContribution = await findContributionById(contributionId);

  if (!currentContribution) {
    throw { code: "CONTRIBUTION_NOT_FOUND" }; // Error si la contribución no existe
  }

  if (data.url !== currentContribution.url) {
    // Verificar si el enlace de Google Drive es público
    await checkIsPublicLinkService(data.url); // Valida acceso público del nuevo URL
  }

  // Verificamos que el usuario sea dueño de la contribución
  if (currentContribution.userId !== userId) {
    throw { code: "UNAUTHORIZED_CONTRIBUTION_EDIT" }; // Error si el usuario no es propietario
  }

  try {
    // Actualizamos la contribución en la base de datos
    const updatedContribution = await updateContribution(contributionId, data);

    // Retornamos solo los campos necesarios para la respuesta
    return {
      id: updatedContribution.id, // ID de la contribución
      title: updatedContribution.title, // Título actualizado
      description: updatedContribution.description, // Descripción actualizada
      url: updatedContribution.url, // URL actualizado
      status: updatedContribution.status, // Estado
      isActive: updatedContribution.isActive, // Si está activa
      likesCount: updatedContribution.likesCount, // Cantidad de likes
      createdAt: updatedContribution.createdAt, // Fecha de creación original
      downloadsCount: updatedContribution._count.downloads, // Cantidad de descargas
    };
  } catch (error) {
    throw { code: "CONTRIBUTION_UPDATE_FAILED", originalError: error }; // Error si falla la actualización
  }
}
