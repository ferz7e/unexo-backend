import { ReportStatus } from "@prisma/client";

// DTO de entrada para crear un reporte
export interface CreateReportDTO {
  id: number; // ID de la contribución a reportar
  description: string; // Descripción del reporte
  reason: number; // FK al ID del motivo de reporte (ReportReason.id)
}

// DTO de entrada para actualizar el estado de un reporte
export interface UpdateStatusReportDTO {
  status: ReportStatus; // Nuevo estado del reporte
}
