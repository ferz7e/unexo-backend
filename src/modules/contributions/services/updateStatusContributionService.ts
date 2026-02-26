import { updateStatusContribution } from "../repositories/contributionsRepository";
import { UpdateStatusContributionDTO } from "../dtos/contributionsDtos";
import { findContributionById } from "../../../repository/findContributionById";
import { createNotification } from "../../../repository/createNotification";
import { createLog } from "../../../repository/createLog";
import { LogType } from "@prisma/client";
import findUserById from "../../../repository/findUserById";

export async function updateStatusContributionService(
  data: UpdateStatusContributionDTO, // DTO con el nuevo estado de la contribución
  contributionId: number, // ID de la contribución a actualizar
  adminId: number // ID del administrador que realiza el cambio
) {
  // 1) Verificar contribución existente
  const currentContribution = await findContributionById(contributionId);
  if (!currentContribution) {
    throw { code: "CONTRIBUTION_NOT_FOUND" }; // Error si la contribución no existe
  }

  // 2) Verificar admin
  const admin = await findUserById(adminId);
  if (!admin) throw { code: "ADMIN_NOT_FOUND" }; // Error si el admin no existe

  // 3) Validar rol de admin
  const role = admin.role;
  const isAdminOrFounder = role === "admin" || role === "founder"; // Solo admin/founder pueden actualizar
  if (!isAdminOrFounder) {
    throw { code: "UNAUTHORIZED" }; // Error si no tiene permisos
  }

  // 4) Actualizar estado de la contribución
  let result;
  try {
    result = await updateStatusContribution(contributionId, data); // Actualiza la contribución en DB
  } catch (error) {
    throw { code: "CONTRIBUTION_UPDATE_FAILED", originalError: error }; // Error si falla la actualización
  }

  // 5) Crear log de la acción
  await createLog({
    type: LogType.updateContributionStatus, // Tipo de log
    description: `Se cambió el estado de la contribución con id : ${contributionId}.`, // Descripción del log
    userId: currentContribution.userId, // Usuario dueño de la contribución
    adminId, // Admin que ejecuta el cambio
  });

  // 6) Crear notificación para el usuario dueño
  await createNotification({
    userId: result.userId, // Usuario que recibe la notificación
    notificationTypeId: 2, // updateContributionState
    message: "Un administrador ha cambiado el estado de tu contribución. Puedes revisarlo en el panel de control.", // Mensaje de notificación
  });
}
