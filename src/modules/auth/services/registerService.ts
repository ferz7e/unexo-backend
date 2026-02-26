import bcrypt from "bcrypt";
import crypto from "crypto";
import { createUser } from "../repositories/authRepository";
import findUserByEmail from "../../../repository/findUserByEmail";
import { RegisterDTO } from "../dtos/authDtos";
import { sendMail } from "../../../services/mailService";
import findBannedEmail from "../../../repository/findBannedEmail";

export async function registerService({ name, email, password }: RegisterDTO) {
  // Verificar si ya existe un usuario con el email proporcionado
  const existingUser = await findUserByEmail(email);
  if (existingUser) {
    throw { code: "EMAIL_ALREADY_USED" };
  }

  // Revisar si el email está en la lista de baneados
  const existingBanned = await findBannedEmail(email);
  if (existingBanned) {
    throw { code: "EMAIL_BANNED" };
  }

  // Hashear la contraseña antes de guardarla en la base de datos
  let hashedPassword: string;
  try {
    hashedPassword = await bcrypt.hash(password, 10);
  } catch (err: any) {
    throw { code: "HASHED_PASSWORD_FAILED" };
  }

  // Generar un token único para la verificación del usuario
  const registerToken = crypto.randomBytes(32).toString("hex");

  // Asignar puntos iniciales al usuario
  const points = 20;

  // Crear el usuario en la base de datos
  let newUser;
  try {
    newUser = await createUser({
      name,
      email,
      password: hashedPassword,
      registerToken,
      points,
    });
  } catch (error: any) {
    throw { code: "CREATE_USER_FAILED" };
  }

  // Construir el enlace de verificación y enviar el email al usuario
  const verifyLink = `${process.env.FRONTEND_URL}/auth/register/verify?id=${newUser.id}&token=${registerToken}`;
  try {
    await sendMail({
      type: "verify",
      email: newUser.email,
      verifyLink,
    });
  } catch {
    throw { code: "EMAIL_SERVICE_FAILED" };
  }

  // Retornar el ID del nuevo usuario
  return newUser.id;
}
