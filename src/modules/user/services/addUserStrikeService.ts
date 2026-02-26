import prisma from "../../../config/prisma";
import findUserById from "../../../repository/findUserById";
import { addUserStrikeWithTx, deleteUserByIdWithTx } from "../repositories/userRepository";
import { createBannedEmailWithTx } from "../../../repository/createBannedEmail";
import { createNotification } from "../../../repository/createNotification";
import { createLog } from "../../../repository/createLog";
import { LogType } from "@prisma/client";

export default async function addUserStrikeService(userId: number, adminId: number) {
  // Obtiene el usuario objetivo al que se le quiere aplicar el strike
  const user = await findUserById(userId);
  // Si el usuario no existe, se corta el flujo
  if (!user) throw { code: "USER_NOT_FOUND" };

  // Obtiene el administrador que ejecuta la acción
  const admin = await findUserById(adminId);
  // Si el administrador no existe, se corta el flujo
  if (!admin) throw { code: "ADMIN_NOT_FOUND" };

  // Valida que quien ejecuta la acción tenga permisos suficientes
  if (admin.role !== "admin" && admin.role !== "founder") {
    throw { code: "UNAUTHORIZED_USER_DELETE" };
  }

  // Evita que se puedan aplicar strikes a administradores o founders
  if (user.role === "admin" || user.role === "founder") {
    throw { code: "CANNOT_STRIKE_ADMIN_OR_FOUNDER" };
  }

  // Si el usuario ya tiene 2 strikes, este sería el tercero y se procede a eliminarlo
  if (user.strikes >= 2) {
    try {
      // Ejecuta la eliminación del usuario y el baneo del email dentro de una transacción
      await prisma.$transaction(async (tx) => {
        await deleteUserByIdWithTx(tx, userId);
        await createBannedEmailWithTx(tx, user.email, "Usuario baneado por acumulación de strikes");
      });

      // Registra un log indicando la eliminación del usuario por strikes
      await createLog({
        type: LogType.userStrike,
        description: `El usuario ${userId} fue eliminado por alcanzar 3 strikes.`,
        userId: userId,
        adminId: adminId,
      });

      // Indica al controller que el usuario fue eliminado
      return { deleted: true };
    } catch {
      // Maneja cualquier fallo durante la eliminación y el baneo
      throw { code: "DELETE_BANNED_USER_FAILED" };
    }
  }

  // Caso normal: se agrega un strike sin eliminar al usuario
  try {
    await addUserStrikeWithTx(prisma, userId);
  } catch {
    // Maneja errores al intentar incrementar los strikes
    throw { code: "ADD_STRIKE_FAILED" };
  }

  // Registra un log indicando que se agregó un strike
  await createLog({
    type: LogType.userStrike,
    description: `Se agregó un strike al usuario ${userId}.`,
    userId: userId,
    adminId: adminId,
  });

  // Define el tipo de notificación asociada al strike
  const notificationTypeId = 4; // addUserStrike
  // Mensaje que recibirá el usuario afectado
  const notificationMessage =
    "Has recibido 1 strike por incumplir nuestras normas. Al acumular 3 strikes, tu cuenta será eliminada.";

  // Crea la notificación para el usuario
  await createNotification({
    userId: userId,
    notificationTypeId,
    message: notificationMessage,
  });

  // Retorna un resultado estándar indicando que el usuario no fue eliminado
  return { deleted: false };
}
