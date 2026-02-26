import { findLikeContribution } from "../repositories/likeRepository";
import { GetLikeStatusResponseDTO } from "../dtos/likesDtos";

// Servicio que determina si un usuario ha dado like a una contribución específica
export async function getLikeStatusService(contributionId: number, userId: number): Promise<GetLikeStatusResponseDTO> {
  // Busca si existe un registro de like en la base de datos
  const existingLike = await findLikeContribution(userId, contributionId);

  // Determina el estado del like
  let bool: boolean;
  if (existingLike) {
    bool = true;
  } else {
    bool = false;
  }

  // Retorna el estado en formato DTO
  return { bool };
}
