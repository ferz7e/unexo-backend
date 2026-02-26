import prisma from "../../../config/prisma";
import { CreateUserType } from "../types/authTypes";

// Crea un nuevo usuario en la base de datos
export async function createUser(data: CreateUserType) {
  return prisma.user.create({
    data: {
      ...data, // datos ya validados y procesados en el service
    },
  });
}

// Marca al usuario como verificado y elimina el token de registro
export async function updateIsVerified(id: number) {
  return prisma.user.update({
    where: { id },
    data: {
      isVerified: true,
      registerToken: null, // se invalida el token una vez verificado
    },
  });
}

// Actualiza la contraseña del usuario y limpia los tokens de reseteo
export async function updateUserPassword(id: number, hashedPassword: string) {
  return prisma.user.update({
    where: { id },
    data: {
      password: hashedPassword,
      resetToken: null,
      resetTokenExpiration: null,
    },
  });
}

// Agrega un token de reseteo y su fecha de expiración al usuario
export async function addResetTokenToUser(id: number, token: string, expires: Date) {
  return prisma.user.update({
    where: { id },
    data: {
      resetToken: token,
      resetTokenExpiration: expires,
    },
  });
}

// Busca un usuario por token de reseteo válido (no expirado)
export async function findUserByResetToken(token: string) {
  return prisma.user.findFirst({
    where: {
      resetToken: token,
      resetTokenExpiration: { gte: new Date() }, // solo si el token sigue vigente
    },
  });
}

// Obtiene los datos necesarios para armar la sesión del usuario
export const findUserSessionDataById = async (userId: number) => {
  return prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      name: true,
      email: true,
      profilePhoto: true,
      role: true,
      points: true,
      strikes: true,
      aliasCbu: true,
      cafesitoUrl: true,
    },
  });
};
