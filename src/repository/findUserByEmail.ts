import prisma from "../config/prisma";

// Busca un usuario por su email
export default async function findUserByEmail(email: string) {
  return prisma.user.findUnique({
    where: { email }, // Filtra por el email del usuario
  });
}
