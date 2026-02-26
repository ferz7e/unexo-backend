import prisma from "../../../config/prisma";
import { UpdateAdDTO } from "../dtos/adDtos";
import { Prisma } from "@prisma/client";
import { AdContractStatus } from "@prisma/client";

// Actualiza los datos de un anuncio existente
export function updateAd(adId: number, data: UpdateAdDTO) {
  return prisma.ad.update({
    where: { id: adId },
    data: {
      imageDesktop: data.imageDesktop,
      imageMobile: data.imageMobile,
      targetUrl: data.targetUrl,
      isActive: data.isActive,
    },
  });
}

// Recupera la lista de anuncios activos ordenados para renderizado
export async function getAds() {
  return prisma.ad.findMany({
    where: {
      isActive: true,
    },
    orderBy: [{ page: "asc" }, { slot: "asc" }, { order: "asc" }],
    select: {
      page: true,
      slot: true,
      order: true,
      imageDesktop: true,
      imageMobile: true,
      targetUrl: true,
      currentAdContract: {
        select: {
          status: true,
        },
      },
    },
  });
}

// Incrementa el contador de clicks del contrato actualmente asignado al anuncio
export const incrementCurrentAdContractClickByAdId = async (adId: number) => {
  const ad = await prisma.ad.findUnique({
    where: { id: adId },
    select: {
      isActive: true,
      currentAdContractId: true,
    },
  });

  if (!ad?.isActive || !ad.currentAdContractId) return;

  await prisma.adContract.update({
    where: {
      id: ad.currentAdContractId,
    },
    data: {
      clicks: {
        increment: 1,
      },
    },
  });
};
// Buscar un Ad por id y obtener solo lo necesario para la lógica
export const findAdById = (adId: number) =>
  prisma.ad.findUnique({
    where: { id: adId },
    select: {
      id: true,
      currentAdContractId: true,
    },
  });

// Buscar un contrato por id y exponer solo los campos necesarios
export const findAdContractById = (adContractId: number) =>
  prisma.adContract.findUnique({
    where: { id: adContractId },
    select: {
      id: true,
      advertiserId: true,
      status: true,
      startDate: true,
      endDate: true,
    },
  });

// Buscar advertiser por id
export const findAdvertiserById = (advertiserId: number) =>
  prisma.advertiser.findUnique({
    where: { id: advertiserId },
    select: {
      id: true,
      email: true,
    },
  });

// Crear contrato pendiente (puede recibir tx para transacción)
export const createAdContract = async ({
  adId,
  advertiserId,
  price,
  tx,
}: {
  adId: number;
  advertiserId: number;
  price: number;
  tx?: Prisma.TransactionClient;
}) => {
  const client = tx || prisma;
  return await client.adContract.create({
    data: {
      adId,
      advertiserId,
      price,
      status: "pending",
      startDate: null,
      endDate: null,
    },
  });
};

// Actualizar el Ad con currentAdContractId (puede recibir tx)
export const setCurrentAdContractId = async (adId: number, contractId: number, tx?: Prisma.TransactionClient) => {
  const client = tx || prisma;
  return await client.ad.update({
    where: { id: adId },
    data: { currentAdContractId: contractId },
  });
};

// Actualizar un contrato existente
// El repo no decide reglas de negocio, solo persiste lo que recibe
export const updateAdContractById = (
  adContractId: number,
  data: {
    status?: AdContractStatus;
    price?: number;
    startDate?: Date | null;
    endDate?: Date | null;
  }
) =>
  prisma.adContract.update({
    where: { id: adContractId },
    data,
  });
