import { findAdById, findAdContractById, updateAdContractById, findAdvertiserById } from "../repositories/adRepository";
import { sendMail } from "../../../services/mailService";
import { AdContractStatus } from "@prisma/client";

export const extendAdContractService = async (adId: number) => {
  // 1. Verificar Ad
  const ad = await findAdById(adId);
  if (!ad) {
    throw { code: "AD_NOT_FOUND" };
  }

  // 2. Verificar contrato actual
  if (!ad.currentAdContractId) {
    throw { code: "AD_CONTRACT_NOT_FOUND" };
  }

  // 3. Obtener contrato
  const adContract = await findAdContractById(ad.currentAdContractId);
  if (!adContract) {
    throw { code: "AD_CONTRACT_NOT_FOUND" };
  }

  // 3.1 Validar estado del contrato

  if (adContract.status !== AdContractStatus.active) {
    throw { code: "AD_CONTRACT_NOT_ACTIVE" };
  }

  // 4. Obtener advertiser
  const advertiser = await findAdvertiserById(adContract.advertiserId);
  if (!advertiser) {
    throw { code: "ADVERTISER_NOT_FOUND" };
  }

  // 5. Extender endDate (+30 días desde el endDate actual)
  const baseDate = adContract.endDate ?? new Date();
  const newEndDate = new Date(baseDate);
  newEndDate.setDate(newEndDate.getDate() + 30);

  // 6. Persistir
  const updatedContract = await updateAdContractById(adContract.id, {
    endDate: newEndDate,
  });

  // 7. Mail
  if (advertiser.email) {
    try {
      await sendMail({
        type: "extend-contract",
        email: advertiser.email,
        endDate: updatedContract.endDate!,
      });
    } catch {
      throw { code: "EMAIL_SERVICE_FAILED" };
    }
  }
};
