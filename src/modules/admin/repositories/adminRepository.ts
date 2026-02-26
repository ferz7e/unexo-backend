import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// Recupera la lista de usuarios con rol admin y su actividad asociada
export const getAdmins = async () => {
  return prisma.user.findMany({
    where: {
      role: "admin",
    },
    select: {
      id: true,
      email: true,
      name: true,
      _count: {
        select: {
          logsPerformed: true, // cantidad de logs donde actuó el admin
        },
      },
    },
  });
};
