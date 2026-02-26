import { deleteUserById } from "../repositories/userRepository";
import findUserById from "../../../repository/findUserById";
import { sendMail } from "../../../services/mailService";

export default async function deleteUserAccountService(userId: number) {
  // Busca el usuario que solicita la eliminación de su cuenta
  const user = await findUserById(userId);

  // Si el usuario no existe, se corta el flujo
  if (!user) {
    throw "USER_NOT_FOUND";
  }

  // Intenta eliminar el usuario de la base de datos
  try {
    await deleteUserById(userId);
  } catch {
    // Maneja errores durante la eliminación del usuario
    throw { code: "DELETE_USER_FAILED" };
  }

  // Intenta enviar el email de confirmación de eliminación de cuenta
  try {
    await sendMail({
      type: "delete-user-account",
      email: user.email,
    });
  } catch {
    // Maneja errores al enviar el email
    throw { code: "EMAIL_SERVICE_FAILED" };
  }
}
