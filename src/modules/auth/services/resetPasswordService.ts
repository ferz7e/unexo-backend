import { findUserByResetToken, updateUserPassword } from "../repositories/authRepository";
import bcrypt from "bcrypt";

// Servicio que restablece la contraseña de un usuario usando un token válido
export default async function resetPasswordService(token: string, newPassword: string) {
  // Buscar al usuario por token de reseteo (válido si no expiró)
  const user = await findUserByResetToken(token);
  if (!user) {
    throw { code: "USER_NOT_FOUND" };
  }

  const currentPassword = user.password;

  // Verificar que la nueva contraseña no sea igual a la actual
  const passwordMatch = await bcrypt.compare(newPassword, currentPassword);
  if (passwordMatch) {
    throw { code: "NEW_PASSWORD_INVALID" };
  }

  // Hashear la nueva contraseña
  let hashedPassword: string;
  try {
    hashedPassword = await bcrypt.hash(newPassword, 10);
  } catch {
    throw { code: "HASHED_PASSWORD_FAILED" };
  }

  // Actualizar la contraseña en la base de datos y limpiar tokens de reseteo
  try {
    await updateUserPassword(user.id, hashedPassword);
  } catch {
    throw { code: "UPDATE_PASSWORD_FAIL" };
  }
}
