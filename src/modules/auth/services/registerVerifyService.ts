import findUserById from "../../../repository/findUserById";
import { updateIsVerified } from "../repositories/authRepository";
import { createNotification } from "../../../repository/createNotification";

export async function registerVerifyService(id: number, token: string) {
  // Buscar el usuario por su ID en la base de datos
  const existingUser = await findUserById(id);
  if (!existingUser) {
    throw { code: "USER_NOT_FOUND" };
  }

  // Verificar que el token proporcionado coincida con el token almacenado
  if (existingUser.registerToken !== token) {
    throw { code: "INVALID_TOKEN" };
  }

  // Actualizar el estado del usuario a verificado y eliminar el token
  const updatedUser = await updateIsVerified(id);
  if (!updatedUser) {
    throw { code: "UPDATE_IS_VERIFIED_FAIL" };
  }

  // Crear notificación de bienvenida (no bloqueante si falla)
  const notificationTypeId = 1; // Tipo registerSuccess
  const notificationMessage = "Gracias por registrarte en Unexo, tienes 20 Nexopoints de regalo.";
  await createNotification({
    userId: id,
    notificationTypeId,
    message: notificationMessage,
  });
}
