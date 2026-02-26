import { findAdById, findAdContractById, updateAdContractById, findAdvertiserById } from "../repositories/adRepository";
import { UpdateAdContractDTO } from "../dtos/adDtos";
import { sendMail } from "../../../services/mailService";

export const updateAdContractService = async (adId: number, data: UpdateAdContractDTO) => {
  // 1. Verificar que el Ad exista
  const ad = await findAdById(adId);
  if (!ad) {
    throw { code: "AD_NOT_FOUND" };
  }

  // 2. Verificar que el Ad tenga un contrato actualmente asociado
  if (!ad.currentAdContractId) {
    throw { code: "AD_CONTRACT_NOT_FOUND" };
  }

  // 3. Obtener el contrato actual
  const adContract = await findAdContractById(ad.currentAdContractId);
  if (!adContract) {
    throw { code: "AD_CONTRACT_NOT_FOUND" };
  }

  // 4. Obtener el advertiser asociado al contrato
  // Nunca se confía en datos enviados desde el cliente
  const advertiser = await findAdvertiserById(adContract.advertiserId);
  if (!advertiser) {
    throw { code: "ADVERTISER_NOT_FOUND" };
  }

  const now = new Date();

  // 5. Armar el objeto de actualización
  // undefined => no toca el campo
  // null => borra el valor
  const updateData: {
    status: "pending" | "active" | "expired" | "canceled";
    price?: number;
    startDate?: Date | null;
    endDate?: Date | null;
  } = {
    status: data.status,
    price: data.price,
  };

  // 6. Reglas de negocio según status
  switch (data.status) {
    case "pending":
      updateData.startDate = null;
      updateData.endDate = null;
      break;

    case "active":
      // Evitar resetear fechas si ya estaba activo
      if (adContract.status !== "active") {
        const startDate = now;
        const endDate = new Date(startDate);
        endDate.setDate(endDate.getDate() + 30);

        updateData.startDate = startDate;
        updateData.endDate = endDate;
      }
      break;

    case "canceled":
      // Cancelación anticipada
      updateData.endDate = now;
      break;

    case "expired":
      // Solo cambia el status
      break;

    default:
      throw { code: "INVALID_AD_CONTRACT_STATUS" };
  }

  // 7. Persistir cambios
  const updatedContract = await updateAdContractById(adContract.id, updateData);

  if (!updatedContract) {
    throw { code: "AD_CONTRACT_UPDATE_FAILED" };
  }

  // 8. Envío de mails según estado
  if (advertiser.email) {
    try {
      // Mail de activación
      if (data.status === "active") {
        await sendMail({
          type: "create-contract",
          email: advertiser.email,
          startDate: updatedContract.startDate!,
          endDate: updatedContract.endDate!,
        });
      }

      // Mail de cancelación
      if (data.status === "canceled") {
        await sendMail({
          type: "canceled-contract",
          email: advertiser.email,
        });
      }
    } catch {
      throw { code: "EMAIL_SERVICE_FAILED" };
    }
  }
};
