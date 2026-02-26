import bcrypt from "bcrypt";
import findUserById from "../../../repository/findUserById";
import { updateUserPassword } from "../repositories/authRepository";

// Servicio que actualiza la contraseña de un usuario autenticado
export default async function updatePasswordService(newPassword: string, userId: number) {
  // Buscar usuario por ID
  const user = await findUserById(userId);
  if (!user) {
    throw { code: "USER_NOT_FOUND" };
  }

  // Validar que la nueva contraseña sea distinta de la actual
  const passwordMatch = await bcrypt.compare(newPassword, user.password);
  if (passwordMatch) {
    throw { code: "NEW_PASSWORD_INVALID" };
  }

  // Hashear la nueva contraseña
  let hashedPassword: string;
  try {
    hashedPassword = await bcrypt.hash(newPassword, 10);
  } catch (err: any) {
    throw { code: "HASHED_PASSWORD_FAILED", originalError: err };
  }

  // Actualizar la contraseña en la base de datos
  try {
    await updateUserPassword(userId, hashedPassword);
  } catch (err: any) {
    throw { code: "UPDATE_PASSWORD_FAIL" };
  }
}
