export const nexoPointsConstants = {
  // Costo en puntos para quien descarga un aporte
  DOWNLOAD: { AMOUNT: 5, OPERATION: "SUB" as const },

  // Recompensa al autor por cada descarga de su aporte
  DOWNLOAD_REWARD: { AMOUNT: 1, OPERATION: "ADD" as const },

  // Recompensa por subir un nuevo aporte
  UPLOAD: { AMOUNT: 5, OPERATION: "ADD" as const },

  // Penalización si una contribución se elimina antes de 30 días
  DELETE_DOWNLOAD_PENALTY: { AMOUNT: 5, OPERATION: "SUB" as const },
};
