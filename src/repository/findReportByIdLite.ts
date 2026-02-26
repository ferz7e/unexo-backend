import prisma from "../config/prisma";

// Obtiene solo datos básicos de un reporte por su ID (solo el ID)
export const findReportByIdLite = async (reportId: number) => {
  return prisma.report.findUnique({
    where: { id: reportId }, // Filtra por ID del reporte
    select: { id: true }, // Selecciona únicamente el ID
  });
};
