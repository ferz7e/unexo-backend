import findUserById from "../../../repository/findUserById";
import { removeUserStrike } from "../repositories/userRepository";
import { createLog } from "../../../repository/createLog";
import { LogType } from "@prisma/client";
import { createNotification } from "../../../repository/createNotification";

export default async function removeUserStrikeService(userId: number, adminId: number) {
  // Obtiene el usuario al que se le quiere remover el strike
  const user = await findUserById(userId);

  // Si el usuario no existe, se corta el flujo
  if (!user) {
    throw { code: "USER_NOT_FOUND" };
  }

  // Obtiene el usuario que ejecuta la acción
  const admin = await findUserById(adminId);

  // Si el administrador no existe, se corta el flujo
  if (!admin) throw { code: "ADMIN_NOT_FOUND" };

  // Valida que quien ejecuta la acción tenga rol admin o founder
  if (admin.role !== "admin" && admin.role !== "founder") {
    throw { code: "UNAUTHORIZED_USER_DELETE" };
  }

  // Evita que los strikes queden en valores negativos
  if (user.strikes <= 0) {
    throw { code: "NULL_USER_STRIKES" };
  }

  // Intenta remover un strike del usuario
  try {
    await removeUserStrike(userId);
  } catch {
    // Maneja errores al actualizar los strikes
    throw { code: "REMOVE_USER_STRIKE_FAILED" };
  }

  // Registra la acción en logs para auditoría
  await createLog({
    type: LogType.userStrike,
    description: `Se eliminó un strike del usuario ${userId}.`,
    userId: userId,
    adminId: adminId,
  });

  // Define el tipo de notificación correspondiente a remover un strike
  const notificationTypeId = 5; //removeUserStrike

  // Mensaje que recibirá el usuario afectado
  const notificationMessage = "Un administrador ha removido un strike de tu cuenta.";

  // Crea la notificación para el usuario
  await createNotification({
    userId: userId,
    notificationTypeId,
    message: notificationMessage,
  });
}
