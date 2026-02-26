import { PrismaClient } from "@prisma/client";

// Instancia única del cliente Prisma para acceso a la base de datos
const prisma = new PrismaClient();

export default prisma;
