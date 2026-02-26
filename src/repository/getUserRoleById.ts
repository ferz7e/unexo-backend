import prisma from "../config/prisma";

// Obtiene únicamente el rol de un usuario por su ID
export async function getUserRoleById(id: number) {
  return prisma.user.findUnique({
    where: { id: id }, // Filtra por ID del usuario
    select: { role: true }, // Selecciona únicamente el campo role
  });
}
