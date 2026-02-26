import findUserById from "../../../repository/findUserById";
import { updateNexopoints } from "../repositories/userRepository";
import { createLog } from "../../../repository/createLog";
import { LogType } from "@prisma/client";

export default async function updateNexopointsService(userId: number, adminId: number, points: number) {
  // Busca el usuario al que se le van a modificar los puntos
  const user = await findUserById(userId);
  // Si el usuario no existe, corta el flujo
  if (!user) throw { code: "USER_NOT_FOUND" };

  // Busca al usuario que solicita la acción
  const admin = await findUserById(adminId);
  // Si el solicitante no existe, corta el flujo
  if (!admin) throw { code: "ADMIN_NOT_FOUND" };

  // Valida que solo admin o founder puedan modificar puntos
  if (admin.role !== "admin" && admin.role !== "founder") {
    throw { code: "UNAUTHORIZED" };
  }

  // Intenta actualizar los NexoPoints del usuario
  try {
    await updateNexopoints(userId, points);
  } catch (error) {
    // Error genérico al persistir el cambio en base de datos
    throw { code: "UPDATE_USER_NEXOPOINTS_FAILED" };
  }

  // Registra la acción en logs para auditoría
  await createLog({
    type: LogType.other,
    description: `Se modificaron los NexoPoints del usuario en ${points}.`,
    userId: userId,
    adminId: adminId,
  });
}
