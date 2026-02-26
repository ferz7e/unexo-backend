import findUserByEmail from "../../../repository/findUserByEmail";
import { addAdminRole } from "../repositories/userRepository";

export default async function addAdminRoleService(email: string) {
  // Busca el usuario por email para validar que exista antes de actualizar el rol
  const existing = await findUserByEmail(email);

  // Si el usuario no existe, se corta el flujo con un error controlado
  if (!existing) {
    throw { code: "USER_NOT_FOUND" };
  }

  try {
    // Actualiza el rol del usuario a administrador
    await addAdminRole(email);
  } catch (error) {
    // Maneja cualquier fallo al intentar actualizar el rol
    throw { code: "UPDATE_ROLE_FAILED" };
  }
}
