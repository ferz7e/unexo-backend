import { GetAdsResponseListDTO, GetAdsResponseDTO } from "../dtos/adDtos";
import { getAds } from "../repositories/adRepository";

export async function getAdsService(): Promise<GetAdsResponseListDTO> {
  try {
    const ads = await getAds();

    // Mapear currentAdContract.status a adStatus
    const mappedAds: GetAdsResponseDTO[] = ads.map((ad) => ({
      page: ad.page,
      slot: ad.slot,
      order: ad.order,
      imageDesktop: ad.imageDesktop,
      imageMobile: ad.imageMobile,
      targetUrl: ad.targetUrl,
      adStatus: ad.currentAdContract?.status ?? null,
    }));

    return mappedAds;
  } catch (error) {
    console.error(error);
    throw { code: "ADS_RECOVERY_FAILED" };
  }
}
