import findUserByEmail from "../../../repository/findUserByEmail";
import { removeAdminRole } from "../repositories/userRepository";

export default async function removeAdminRoleService(email: string) {
  // Busca el usuario por email para verificar que exista
  const existing = await findUserByEmail(email);

  // Si no existe un usuario con ese email, corta el flujo
  if (!existing) {
    throw { code: "USER_NOT_FOUND" };
  }

  // Intenta remover el rol de administrador del usuario
  try {
    await removeAdminRole(email);
  } catch {
    // Maneja cualquier error ocurrido durante la actualización del rol
    throw { code: "UPDATE_ROLE_FAILED" };
  }
}
