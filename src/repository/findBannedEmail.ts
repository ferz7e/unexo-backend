import prisma from "../config/prisma";

// Busca un email baneado por su dirección
export default async function findBannedEmail(email: string) {
  return await prisma.bannedEmail.findUnique({
    where: { email }, // Filtra por email
    select: { id: true }, // Retorna solo el ID si existe
  });
}
