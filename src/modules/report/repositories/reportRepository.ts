import prisma from "../../../config/prisma";
import { UpdateStatusReportDTO } from "../dtos/reportDtos";

// Crea un nuevo reporte en la base de datos
export async function createReport(
  contributionId: number,
  reportedUserId: number,
  reporterId: number,
  reasonId: number,
  description: string
) {
  return prisma.report.create({
    data: {
      contributionId, // ID de la contribución reportada
      userId: reportedUserId, // ID del usuario que está siendo reportado
      reporterId, // ID del usuario que reporta
      reasonId, // ID del motivo del reporte
      description, // Descripción del reporte
    },
  });
}

// Busca un motivo de reporte por su ID
export async function findReasonById(reasonId: number) {
  return prisma.reportReason.findUnique({
    where: { id: reasonId },
  });
}

// Actualiza el estado de un reporte existente
export function updateStatusReport(reportId: number, data: UpdateStatusReportDTO) {
  return prisma.report.update({
    where: { id: reportId }, // Filtra por ID del reporte
    data, // Actualiza los campos proporcionados en el DTO
  });
}
