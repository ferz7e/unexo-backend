import { findAdById, findAdvertiserById, createAdContract, setCurrentAdContractId } from "../repositories/adRepository";
import prisma from "../../../config/prisma";

export const addAdContractService = async (adId: number, advertiserId: number, price: number) => {
  // Verificar que exista el Ad
  const existingAd = await findAdById(adId);
  if (!existingAd) throw { code: "AD_NOT_FOUND" };

  // Verificar que exista el Advertiser
  const existingAdvertiser = await findAdvertiserById(advertiserId);
  if (!existingAdvertiser) throw { code: "ADVERTISER_NOT_FOUND" };

  // Crear contrato y actualizar el Ad dentro de una transacción
  try {
    await prisma.$transaction(async (tx) => {
      const contract = await createAdContract({ adId, advertiserId, price, tx });
      await setCurrentAdContractId(adId, contract.id, tx);
    });
  } catch (error: any) {
    throw { code: "CREATE_CONTRACT_FAILED" };
  }
};
