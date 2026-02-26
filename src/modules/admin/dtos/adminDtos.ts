// DTO de salida para un administrador individual
export interface GetAdminResponseDTO {
  id: number;
  email: string;
  name: string;
  logsCount: number;
}

// DTO de salida para la lista de administradores
export type GetAdminsResponseListDTO = GetAdminResponseDTO[];
