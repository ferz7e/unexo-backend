// src/services/deleteContributionService.ts
import prisma from "../../../config/prisma";
import { deleteContributionWithTx } from "../repositories/contributionsRepository";
import { findContributionById } from "../../../repository/findContributionById";
import updateNexoPoints from "../../../services/updateNexoPoints";
import { nexoPointsConstants } from "../../../config/nexoPointConstants";
import { createNotification } from "../../../repository/createNotification";
import { createLog } from "../../../repository/createLog";
import { LogType } from "@prisma/client";

export default async function deleteContributionService(
  contributionId: number, // ID de la contribución a eliminar
  userId: number, // ID del usuario que solicita la eliminación
  userRole: string // Rol del usuario que solicita la eliminación
) {
  // 1. Buscar contribución (sin transacción)
  const contribution = await findContributionById(contributionId);
  if (!contribution) throw { code: "CONTRIBUTION_NOT_FOUND" }; // Error si no existe

  // 2. Validar permisos
  const isOwner = contribution.userId === userId; // Verifica si el usuario es dueño
  const isAdminOrFounder = userRole === "admin" || userRole === "founder"; // Verifica rol elevado

  if (!isOwner && !isAdminOrFounder) {
    throw { code: "UNAUTHORIZED_CONTRIBUTION_DELETE" }; // Error si no tiene permisos
  }

  // 3. Calcular antigüedad para penalizar
  const createdAt = new Date(contribution.createdAt); // Fecha de creación
  const daysDiff = (Date.now() - createdAt.getTime()) / (1000 * 60 * 60 * 24); // Diferencia en días
  const mustPenalize = daysDiff < 30; // Penaliza solo si la contribución tiene menos de 30 días

  // 4. Transacción atómica
  await prisma.$transaction(async (tx) => {
    // Penalizar solo si el dueño borra su propia contribución
    if (mustPenalize && isOwner) {
      await updateNexoPoints(
        contribution.userId, // Usuario a penalizar
        nexoPointsConstants.DELETE_DOWNLOAD_PENALTY.AMOUNT, // Monto de penalización
        nexoPointsConstants.DELETE_DOWNLOAD_PENALTY.OPERATION, // Tipo de operación
        tx // Transacción de Prisma
      );
    }

    // Borrar contribución
    await deleteContributionWithTx(contributionId, tx); // Eliminación dentro de la transacción

    // Crear log solo si lo borra admin o founder
    if (isAdminOrFounder) {
      await createLog({
        type: LogType.contributionDeleted, // Tipo de log
        description: `Contribución id: ${contributionId} eliminada por administrador.`, // Descripción
        userId: contribution.userId, // Usuario dueño de la contribución
        adminId: userId, // Usuario que ejecuta la acción
      });
    }

    // Crear notificación solo si lo borra admin o founder
    if (isAdminOrFounder) {
      const notificationTypeId = 3; //deleteContribution
      const notificationMessage = `Un administrador ha borrado tu contribución "${contribution.title}"`; // Mensaje de notificación

      await createNotification({
        userId: contribution.userId, // Usuario que recibirá la notificación
        notificationTypeId, // Tipo de notificación
        message: notificationMessage, // Contenido
      });
    }
  });
}
