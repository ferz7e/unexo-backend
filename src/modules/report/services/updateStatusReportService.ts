import { updateStatusReport } from "../repositories/reportRepository"; // Función para actualizar el estado de un reporte
import { UpdateStatusReportDTO } from "../dtos/reportDtos"; // DTO para la actualización del reporte
import { findReportById } from "../../../repository/findReportById"; // Función para buscar un reporte por ID
import findUserById from "../../../repository/findUserById"; // Función para buscar un usuario por ID
import { createLog } from "../../../repository/createLog"; // Función para crear un log
import { LogType } from "@prisma/client"; // Enum de tipos de log

export async function updateStatusReportService(data: UpdateStatusReportDTO, reportId: number, adminId: number) {
  // 1) Buscar el reporte actual por su ID
  const currentReport = await findReportById(reportId);

  // 2) Si no existe el reporte, lanzar error
  if (!currentReport) {
    throw { code: "REPORT_NOT_FOUND" };
  }

  // 3) Buscar al usuario admin que intenta realizar la acción
  const admin = await findUserById(adminId);

  // 4) Si no existe el admin, lanzar error
  if (!admin) throw { code: "ADMIN_NOT_FOUND" };

  // 5) Verificar que el usuario tenga rol de admin o founder
  if (admin.role !== "admin" && admin.role !== "founder") {
    throw { code: "UNAUTHORIZED_USER_DELETE" };
  }

  try {
    // 6) Actualizar el estado del reporte
    await updateStatusReport(reportId, data);
  } catch (error) {
    // 7) Si falla la actualización, lanzar error con detalle original
    throw { code: "REPORT_UPDATE_FAILED", originalError: error };
  }

  // 8) Crear un log del cambio de estado
  await createLog({
    type: LogType.other, // 9) Tipo de log, se usa 'other' por ser cambio de estado
    description: `Se cambio el estado del reporte ${reportId}`, // 10) Descripción del log
    userId: currentReport.userId, // 11) Usuario al que pertenece el reporte
    adminId: adminId, // 12) Admin que realizó la acción
  });
}
