import { ContributionStatus } from "@prisma/client";

// DTO de entrada para crear una contribución
// Representa los datos que el usuario debe enviar al crear una contribución
export interface CreateContributionDTO {
  title: string;
  description: string;
  url: string;
  typeId: number;
  facultyId: number;
  degreeId: number;
  yearId: number;
  subjectId: number;
}

// DTO de salida tras crear una contribución
// Devuelve únicamente el ID de la contribución creada
export interface CreateContributionResponseDTO {
  contributionId: number;
}

// DTO de salida para el detalle completo de una contribución
// Se utiliza para mostrar la contribución en la vista de detalle
export interface GetContributionsByIdResponseDTO {
  id: number;
  title: string;
  description: string;
  createdAt: Date;
  likesCount: number;
  downloadsCount: number;
  status: "active" | "suspended" | "deleted";
  type: {
    id: number;
    name: string;
  };
  faculty: {
    id: number;
    name: string;
  };
  degree: {
    id: number;
    name: string;
  };
  academicYear: {
    id: number;
    name: string;
  };
  subject: {
    id: number;
    name: string;
  };
  user: {
    id: number;
    name: string;
    profilePhoto: string | null;
    role: "user" | "admin" | "founder";
  };
}
/* ============================================
 GET USER CONTRIBUTIONS
============================================ */

// DTO de entrada para paginación
export interface GetContributionsQueryDTO {
  page?: string; // viene como string desde req.query
}

// DTO de salida para listados de contribuciones en el panel de usuario
// Incluye solo los campos necesarios para mostrar en listas
export interface GetContributionResponseDTO {
  id: number;
  title: string;
  description: string;
  url: string;
  status: "active" | "suspended" | "deleted";
  isActive: boolean;
  likesCount: number;
  createdAt: Date;
  downloadsCount: number;
}

// DTO de salida para múltiples contribuciones
// Representa un array de contribuciones de un usuario
export type GetContributionsResponseListDTO = {
  data: GetContributionResponseDTO[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

/* ============================================
UPDATE CONTRIBUTIONS
============================================ */
// DTO de entrada para actualizar una contribución
// Contiene los campos que se pueden modificar
export interface UpdateContributionDTO {
  title: string;
  description: string;
  isActive: boolean;
  url: string;
}

// DTO de entrada para actualizar solo el estado de la contribución
// Se usa principalmente en el panel de administración
export interface UpdateStatusContributionDTO {
  status: ContributionStatus;
}
