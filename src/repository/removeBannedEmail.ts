import prisma from "../config/prisma";

// Elimina un email baneado por su dirección
export async function removeBannedEmail(email: string) {
  return prisma.bannedEmail.delete({
    where: { email }, // Filtra por email a eliminar
  });
}
