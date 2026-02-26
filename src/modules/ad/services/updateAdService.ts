import { UpdateAdDTO } from "../dtos/adDtos";
import { updateAd } from "../repositories/adRepository";

// Orquesta la actualización de un anuncio
export async function updateAdService(adId: number, data: UpdateAdDTO) {
  try {
    // Ejecuta la actualización en el repositorio
    return await updateAd(adId, data);
  } catch (error: any) {
    // Normaliza el error para la capa superior
    throw { code: "AD_UPDATE_FAILED", originalError: error };
  }
}
