import prisma from "../../../config/prisma";
import findUserById from "../../../repository/findUserById";
import { deleteUserByIdWithTx } from "../repositories/userRepository";
import { createBannedEmailWithTx } from "../../../repository/createBannedEmail";
import { sendMail } from "../../../services/mailService";
import { createLog } from "../../../repository/createLog";
import { LogType } from "@prisma/client";

export default async function deleteUserByAdminService(adminId: number, deletedUserId: number) {
  // Se valida que el usuario que solicita la acción exista
  const admin = await findUserById(adminId);
  if (!admin) throw { code: "ADMIN_NOT_FOUND" };

  // Se valida que el usuario a eliminar exista
  const user = await findUserById(deletedUserId);
  if (!user) throw { code: "USER_NOT_FOUND" };

  // Founder tiene permisos amplios con restricciones claras
  if (admin.role === "founder") {
    // No puede autoeliminarse
    if (admin.id === user.id) {
      throw { code: "UNAUTHORIZED_USER_DELETE" };
    }

    // No puede eliminar a otro founder
    if (user.role === "founder") {
      throw { code: "UNAUTHORIZED_USER_DELETE" };
    }

    // Puede eliminar admins y users
  }

  // Administrador con permisos restringidos frente a roles superiores
  else if (admin.role === "admin") {
    // Puede autoeliminarse
    if (admin.id === user.id) {
      // permitido
    } else {
      // No puede eliminar founders
      if (user.role === "founder") throw { code: "UNAUTHORIZED_USER_DELETE" };
      // No puede eliminar otros admins
      if (user.role === "admin") throw { code: "UNAUTHORIZED_USER_DELETE" };
      // Puede eliminar usuarios comunes
    }
  }

  // Usuario común solo puede eliminar su propia cuenta
  else if (admin.role === "user") {
    if (admin.id !== user.id) throw { code: "UNAUTHORIZED_USER_DELETE" };
  }

  // Se ejecuta la eliminación del usuario y el baneo del email dentro de una transacción
  try {
    await prisma.$transaction(async (tx) => {
      await deleteUserByIdWithTx(tx, deletedUserId);
      await createBannedEmailWithTx(tx, user.email, "Usuario eliminado y marcado como baneado");
    });
  } catch (error) {
    // Se encapsula cualquier fallo transaccional bajo un error de dominio
    throw { code: "DELETE_BANNED_USER_FAILED" };
  }

  // Se registra el evento solo si la acción fue realizada por admin o founder
  if (admin.role === "admin" || admin.role === "founder") {
    await createLog({
      type: LogType.userDeleted,
      description: `Usuario ${deletedUserId} eliminado por administrador.`,
      userId: null,
      adminId: adminId,
    });
  }

  // Se notifica al usuario eliminado por correo electrónico
  try {
    await sendMail({
      type: "delete-admin-account",
      email: user.email,
    });
  } catch {
    // El fallo en el envío de email se reporta como error específico
    throw { code: "EMAIL_SERVICE_FAILED" };
  }
}
