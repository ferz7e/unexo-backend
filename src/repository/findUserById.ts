import prisma from "../config/prisma";

// Busca un usuario por su ID
export default async function findUserById(id: number) {
  return prisma.user.findUnique({
    where: { id }, // Filtra por ID del usuario
  });
}
