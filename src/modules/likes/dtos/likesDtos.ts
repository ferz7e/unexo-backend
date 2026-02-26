// dto de salida para getLikeStatus
export interface GetLikeStatusResponseDTO {
  // Indica si el usuario ha dado like o no
  bool: boolean;
}

// dto de salida para toggleLike
export interface ToggleLikeResponseDTO {
  // Indica la acción realizada: agregado o removido
  action: "added" | "removed";
}
