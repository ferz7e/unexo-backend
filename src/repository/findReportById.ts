import prisma from "../config/prisma";

// Obtiene un reporte por su ID
export const findReportById = async (reportId: number) => {
  return prisma.report.findUnique({
    where: { id: reportId }, // Filtra por ID del reporte
  });
};
