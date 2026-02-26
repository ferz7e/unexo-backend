import prisma from "../../../config/prisma";
import {
  findDownloadContributionByIdByUser,
  createDownloadContributionWithTx,
} from "../repositories/downloadContributionRepository";
import { nexoPointsConstants } from "../../../config/nexoPointConstants";
import updateNexoPoints from "../../../services/updateNexoPoints";
import { findContributionById } from "../../../repository/findContributionById";

export default async function downloadContributionService(userId: number, contributionId: number) {
  const DOWNLOAD = nexoPointsConstants.DOWNLOAD; // Configuración de puntos por descarga
  const REWARD = nexoPointsConstants.DOWNLOAD_REWARD; // Configuración de recompensa al autor

  // 1. Verificar si el usuario ya descargó esta contribución
  const existing = await findDownloadContributionByIdByUser(userId, contributionId);
  if (existing) throw { code: "ALREADY_DOWNLOADED" };

  // 2. Obtener contribución
  const contribution = await findContributionById(contributionId);
  if (!contribution) throw { code: "CONTRIBUTION_NOT_FOUND" };

  // 3. Revisar que el estado de la contribución sea "active"
  if (contribution.status !== "active") {
    throw { code: "CONTRIBUTION_INACTIVE" };
  }

  // 4. Evitar que el autor descargue su propio aporte
  if (contribution.userId === userId) throw { code: "CANNOT_DOWNLOAD_OWN_CONTRIBUTION" };

  // 5. Ejecutar transacción atómica
  return prisma.$transaction(async (tx) => {
    // 5.1 Crear registro de descarga
    try {
      await createDownloadContributionWithTx(userId, contributionId, tx);
    } catch {
      throw { code: "CREATE_DOWNLOAD_FAILED" }; // Error al crear registro de descarga
    }

    // 5.2 Actualizar puntos del usuario que descarga
    await updateNexoPoints(userId, DOWNLOAD.AMOUNT, DOWNLOAD.OPERATION, tx);

    // 5.3 Recompensar al autor del aporte
    await updateNexoPoints(contribution.userId, REWARD.AMOUNT, REWARD.OPERATION, tx);

    // 6. Devolver URL de descarga
    return contribution.url;
  });
}
