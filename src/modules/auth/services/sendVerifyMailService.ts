import { sendMail } from "../../../services/mailService";
import findUserById from "../../../repository/findUserById";

// Servicio que reenvía el email de verificación a un usuario
export async function sendVerifyMailService(userId: number) {
  // Buscar usuario por ID
  const user = await findUserById(userId);

  // Validar que el usuario exista
  if (!user) {
    throw { code: "USER_NOT_FOUND" };
  }

  // Validar que el token de registro exista
  if (!user.registerToken) {
    throw { code: "NO_REGISTER_TOKEN" };
  }

  const verifyLink = `${process.env.FRONTEND_URL}/auth/register/verify?id=${userId}&token=${user.registerToken}`;

  // Enviar email de verificación
  try {
    await sendMail({
      type: "verify",
      email: user.email,
      verifyLink,
    });
  } catch {
    throw { code: "EMAIL_SERVICE_FAILED" };
  }
}
