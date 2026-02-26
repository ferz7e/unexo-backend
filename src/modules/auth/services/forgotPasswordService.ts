import findUserByEmail from "../../../repository/findUserByEmail";
import { addResetTokenToUser } from "../repositories/authRepository";
import { sendMail } from "../../../services/mailService";
import crypto from "crypto";

export default async function forgotPasswordService(email: string): Promise<void> {
  // Busca el usuario asociado al email
  const user = await findUserByEmail(email);
  if (!user) {
    throw { code: "USER_NOT_FOUND" };
  }
  const userId = user.id;

  // Genera un token seguro y define su expiración (1 hora)
  const rawToken = crypto.randomBytes(32).toString("hex");
  const expires = new Date(Date.now() + 60 * 60 * 1000);

  // Persiste el token de reseteo y su expiración en la base de datos
  try {
    await addResetTokenToUser(userId, rawToken, expires);
  } catch (err: any) {
    throw { code: "ADD_RESET_TOKEN_TO_USER_FAIL", originalError: err };
  }

  // Construye el link de reseteo y envía el email al usuario
  const resetLink = `${process.env.FRONTEND_URL}/auth/password/reset?token=${rawToken}`;
  try {
    await sendMail({
      type: "reset-password",
      email: user.email,
      resetLink,
    });
  } catch {
    throw { code: "EMAIL_SERVICE_FAILED" };
  }
}
