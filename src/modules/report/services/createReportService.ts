import { findContributionById } from "../../../repository/findContributionById"; // Función para buscar una contribución por ID
import { createReport, findReasonById } from "../repositories/reportRepository"; // Funciones para crear reporte y buscar motivo
import findUserById from "../../../repository/findUserById"; // Función para buscar un usuario por ID

export default async function createReportService(
  contributionId: number,
  reporterId: number,
  description: string,
  reasonId: number
) {
  // 1) Validar que la contribución exista
  const existing = await findContributionById(contributionId);
  if (!existing) {
    throw { code: "CONTRIBUTION_NOT_FOUND" }; // Error si la contribución no existe
  }

  // 2) Obtener el usuario al que se reporta
  const reportedUserId = existing.userId;
  const reportedUser = await findUserById(reportedUserId);
  if (!reportedUser) {
    throw { code: "REPORTED_USER_NOT_FOUND" }; // Error si el usuario reportado no existe
  }

  // 3) No se permite reportar a founders
  if (reportedUser.role === "founder") {
    throw { code: "CANNOT_REPORT_FOUNDER" }; // Error si se intenta reportar a un founder
  }

  // 4) Validar que el motivo de reporte exista
  const reason = await findReasonById(reasonId);
  if (!reason) {
    throw { code: "INVALID_REASON" }; // Error si el motivo no existe
  }

  // 5) Crear reporte en base de datos
  try {
    return await createReport(contributionId, reportedUserId, reporterId, reasonId, description);
  } catch (error) {
    throw { code: "CREATE_REPORT_FAILED" }; // Error si falla la creación del reporte
  }
}
