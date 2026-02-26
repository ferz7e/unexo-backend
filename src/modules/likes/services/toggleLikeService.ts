import {
  findLikeContribution,
  createLikeContribution,
  deleteLikeContribution,
  countLikesByContribution,
  updateContributionLikesCount,
} from "../repositories/likeRepository";
import { ToggleLikeResponseDTO } from "../dtos/likesDtos";

// Servicio que alterna el estado de like de una contribución para un usuario
export async function toggleLikeService(contributionId: number, userId: number): Promise<ToggleLikeResponseDTO> {
  // Recupera si el usuario ya dio like a la contribución
  const existingLike = await findLikeContribution(userId, contributionId);

  // Validación: si no se pudo recuperar el estado del like
  if (existingLike === undefined) {
    throw { code: "LIKE_CONTRIBUTION_RECOVERY_FAILED" };
  }

  if (existingLike) {
    // Si ya existe like, se intenta eliminar
    try {
      await deleteLikeContribution(userId, contributionId);
    } catch {
      throw { code: "REMOVE_LIKE_FAILED" };
    }

    // Recalcular el total de likes después de eliminar
    const totalLikes = await countLikesByContribution(contributionId);
    if (totalLikes < 0) {
      throw { code: "LIKE_COUNT_FAILED" };
    }

    // Actualizar el contador de likes en la contribución
    try {
      await updateContributionLikesCount(contributionId, totalLikes);
    } catch {
      throw { code: "UPDATE_LIKE_COUNT_FAILED" };
    }

    // Retorna acción realizada
    return { action: "removed" };
  } else {
    // Si no existe like, se intenta crear
    try {
      await createLikeContribution(userId, contributionId);
    } catch {
      throw { code: "CREATE_LIKE_FAILED" };
    }

    // Recalcular el total de likes después de crear
    const totalLikes = await countLikesByContribution(contributionId);
    if (totalLikes < 0) {
      throw { code: "LIKE_COUNT_FAILED" };
    }

    // Actualizar el contador de likes en la contribución
    try {
      await updateContributionLikesCount(contributionId, totalLikes);
    } catch {
      throw { code: "UPDATE_LIKE_COUNT_FAILED" };
    }

    // Retorna acción realizada
    return { action: "added" };
  }
}
