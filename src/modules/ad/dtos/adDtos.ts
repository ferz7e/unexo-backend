// DTO de entrada para actualización de anuncios
export interface UpdateAdDTO {
  imageDesktop: string | null;
  imageMobile: string | null;
  targetUrl: string | null;
  isActive: boolean;
}

// DTO de salida para un anuncio individual
export interface GetAdsResponseDTO {
  // Ubicación lógica donde se muestra el anuncio
  page: "register" | "login" | "landing" | "account" | "search" | "contribution" | "dashboard";

  // Tipo de slot visual del anuncio
  slot: "sidebar" | "banner";

  // Orden de aparición dentro del slot
  order: number;

  // Recursos opcionales del anuncio
  imageDesktop?: string | null;
  imageMobile?: string | null;
  targetUrl?: string | null;
}

// DTO de salida para listado de anuncios
export type GetAdsResponseListDTO = GetAdsResponseDTO[];

//DTO de entrada para crear un contrato
export interface AddAdContractDTO {
  advertiserId: number;
  price: number;
}

//DTO de entrada para crear un contrato
export interface UpdateAdContractDTO {
  status: "pending" | "active" | "expired" | "canceled";
  price: number;
}
