import { getFilteredAds } from "../repositories/filterRepository";
import { GetFilteredAdsDTO, GetFilteredAdsResponseListDTO } from "../dtos/filterDtos";

// Servicio para obtener ads filtradas visibles para founder
export async function getFilteredFounderAdsService(query: GetFilteredAdsDTO): Promise<GetFilteredAdsResponseListDTO> {
  try {
    const filters: any = {}; // objeto de filtros inicial

    if (query.id) {
      const idNum = Number(query.id); // convertir id a número
      if (!isNaN(idNum)) {
        filters.id = idNum; // asignar filtro por id si es válido
      }
    }

    if (query.page) {
      filters.page = query.page; // asignar filtro por página si se proporciona
    }

    // Obtener ads filtradas desde el repositorio
    const data = await getFilteredAds(filters);

    return data.map((ad) => {
      const contract = ad.currentAdContract;

      return {
        id: ad.id,
        page: ad.page,
        slot: ad.slot,
        order: ad.order,
        imageDesktop: ad.imageDesktop,
        imageMobile: ad.imageMobile,
        isActive: ad.isActive,
        targetUrl: ad.targetUrl,

        contractId: contract?.id ?? null,
        advertiserId: contract?.advertiserId ?? null,
        startDate: contract?.startDate ?? null,
        endDate: contract?.endDate ?? null,
        status: contract?.status ?? null,
        price: contract?.price ?? null,
        clicks: contract?.clicks ?? null,

        advertiserName: contract?.advertiser?.name ?? null,
        advertiserEmail: contract?.advertiser?.email ?? null,
        advertiserPhone: contract?.advertiser?.phone ?? null,
      };
    });
  } catch (err) {
    throw { code: "ADS_RECOVERY_FAILED" }; // error genérico de recuperación
  }
}
