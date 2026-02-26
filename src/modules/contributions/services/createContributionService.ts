import prisma from "../../../config/prisma";
import { createContributionWithTx, findExistingUrl } from "../repositories/contributionsRepository";
import { CreateContributionDTO } from "../dtos/contributionsDtos";
import { checkIsPublicLinkService } from "./checkIsPublicLinkService";
import updateNexoPoints from "../../../services/updateNexoPoints";
import { nexoPointsConstants } from "../../../config/nexoPointConstants";

export default async function createContributionService(data: CreateContributionDTO, userId: number): Promise<number> {
  // 1. Verificar URL duplicada (fuera de tx)
  const existing = await findExistingUrl(data.url);
  if (existing) {
    throw { code: "CONTRIBUTION_URL_ALREADY_EXISTS" };
  }

  // 2. Validar link público (fuera de tx)
  await checkIsPublicLinkService(data.url);

  // 3. Transacción atómica
  const contributionId = await prisma.$transaction(async (tx) => {
    // 3.1 Crear contribución
    const newContribution = await createContributionWithTx(data, userId, tx);

    // 3.2 Sumar NexoPoints por upload
    await updateNexoPoints(userId, nexoPointsConstants.UPLOAD.AMOUNT, nexoPointsConstants.UPLOAD.OPERATION, tx);

    return newContribution.id;
  });

  return contributionId;
}
