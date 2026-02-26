/* ============================================
  CONTRIBUTIONS
============================================ */
// DTO de entrada para filtrar contribuciones
export type GetFilteredContributionsDTO = {
  type?: string; // Filtrado por tipo de contribución
  faculty?: string; // Filtrado por facultad
  degree?: string; // Filtrado por carrera
  academicYear?: string; // Filtrado por año académico
  subject?: string; // Filtrado por materia
  page?: string; // opcional, default = 1
};

// DTO de salida por contribución
export type GetFilteredContributionResponseDTO = {
  id: number; // ID de la contribución
  title: string; // Título
  user: {
    name: string; // Nombre del autor
    profilePhoto?: string | null; // Foto de perfil opcional
    role: "user" | "admin" | "founder"; // Rol del autor
  };
  facultyId: number; // ID de facultad
  likesCount: number; // Cantidad de likes
  downloadsCount: number; // Cantidad de descargas
};

// DTO de salida: arreglo de contribuciones filtradas
export type GetFilteredContributionResponseListDTO = {
  data: GetFilteredContributionResponseDTO[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

/* ============================================
  CONTRIBUTIONS BY ADMIN
============================================ */

// DTO de entrada para filtrar contribuciones desde admin
export type GetFilteredAdminContributionsDTO = {
  id?: string; // ID de la contribución
  status?: string; // Estado de la contribución
  page?: string; // opcional, default = 1
};

// DTO de salida individual para admin
export interface GetFilteredAdminContributionResponseDTO {
  id: number;
  title: string;
  description: string;
  url: string;
  status: string;
  user: {
    name: string;
    role: "user" | "admin" | "founder";
  };
  likesCount: number;
  downloadsCount: number;
}

// DTO de salida lista para admin con paginación
export interface GetFilteredAdminContributionResponseListDTO {
  data: GetFilteredAdminContributionResponseDTO[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

/* ============================================
  USERS BY ADMIN
============================================ */

// DTO de entrada para filtrar usuarios desde admin
export type GetFilteredAdminUserDTO = {
  id?: string; // Filtrar por ID (opcional)
  strikes?: number; // Filtrar por cantidad de strikes (opcional)
  page?: number; // Página actual para paginación (opcional, default = 1)
};

// DTO salida individual de usuario filtrado
export interface GetFilteredAdminUserResponseDTO {
  id: number;
  name: string;
  email: string;
  role: "user" | "admin" | "founder";
  strikes: number;
  points: number;
  _count: {
    contributions: number;
    likesOnContributions: number;
    downloads: number;
  };
}

// DTO salida lista de usuarios filtrados con meta de paginación
export type GetFilteredAdminUserResponseListDTO = {
  data: GetFilteredAdminUserResponseDTO[];
  meta: {
    page: number; // Página actual
    limit: number; // Límite de items por página
    total: number; // Total de usuarios que cumplen filtros
    totalPages: number; // Total de páginas
  };
};

/* ============================================
  REPORTS
============================================ */
// DTO entrada para filtrar reportes
export type GetFilteredReportsDTO = {
  id?: string;
  contributionId?: string;
  reason?: string;
  reportStatus?: string; // "pending" | "reviewing" | "resolved"
  page?: number; // Página actual para paginación (opcional, default = 1)
};

// DTO salida por reporte
export interface GetFilteredReportsResponseDTO {
  id: number;
  reporterId: number;
  userId: number;
  contributionId: number;
  reasonId: number;
  description: string;
  status: "pending" | "reviewing" | "resolved";
  createdAt: Date;
  userStrikes: number;
  contributionUrl: string;
  contributionStatus: "active" | "suspended" | "deleted";
}

// DTO salida lista de reportes
export type GetFilteredReportsResponseListDTO = {
  data: GetFilteredReportsResponseDTO[];
  meta: {
    page: number; // Página actual
    limit: number; // Límite de items por página
    total: number; // Total de usuarios que cumplen filtros
    totalPages: number; // Total de páginas
  };
};

/* ============================================
  LOGS
============================================ */

// DTO entrada para filtrar logs
export interface GetFilteredLogsDTO {
  id?: string;
  type?: "userDeleted" | "userStrike" | "contributionDeleted" | "updateContributionStatus" | "other";
  page?: number; // Página actual para paginación (opcional, default = 1)
}

// DTO salida individual de log
export interface GetFilteredLogsResponseDTO {
  id: number;
  type: "userDeleted" | "userStrike" | "contributionDeleted" | "updateContributionStatus" | "other";
  userId: number | null;
  adminId: number | null;
  isSystem: boolean;
  createdAt: Date;
}

// DTO salida lista de logs
export type GetFilteredLogsResponseListDTO = {
  data: GetFilteredLogsResponseDTO[];
  meta: {
    page: number; // Página actual
    limit: number; // Límite de items por página
    total: number; // Total de usuarios que cumplen filtros
    totalPages: number; // Total de páginas
  };
};

/* ============================================
  ADS
============================================ */

// DTO entrada para filtrar ads
export interface GetFilteredAdsDTO {
  id?: string;
  page?: "register" | "login" | "landing" | "account" | "search" | "contribution" | "dashboard";
}

// DTO salida individual de ad
export interface GetFilteredAdsResponseDTO {
  id: number;
  page: "register" | "login" | "landing" | "account" | "search" | "contribution" | "dashboard";
  slot: "sidebar" | "banner";
  order: number;
  imageDesktop?: string | null;
  imageMobile?: string | null;
  isActive: boolean;
  targetUrl?: string | null;

  contractId: number | null;
  advertiserId: number | null;
  startDate: Date | null;
  endDate: Date | null;
  status: "pending" | "active" | "expired" | "canceled" | null;
  price: number | null;
  clicks: number | null;

  advertiserName: string | null;
  advertiserEmail: string | null;
  advertiserPhone: string | null;
}

// DTO salida lista de ads
export type GetFilteredAdsResponseListDTO = GetFilteredAdsResponseDTO[];
