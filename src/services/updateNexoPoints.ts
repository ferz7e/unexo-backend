import prisma from "../config/prisma";
import type { Prisma, PrismaClient } from "@prisma/client";

export type NexoPointOperation = "ADD" | "SUB";

/**
 * Actualiza los puntos de un usuario.
 * Si se pasa un cliente transaccional (`tx`), la operación ocurre dentro de esa transacción.
 */
export default async function updateNexoPoints(
  userId: number,
  amount: number,
  operation: NexoPointOperation,
  tx?: PrismaClient | Prisma.TransactionClient
) {
  const client = tx ?? prisma;

  // 1. Obtener los puntos del usuario
  const user = await client.user.findUnique({
    where: { id: userId },
    select: { points: true },
  });

  if (!user) throw { code: "USER_NOT_FOUND" };

  // 2. Verificar puntos suficientes
  if (operation === "SUB" && user.points < amount) {
    throw { code: "INSUFFICIENT_POINTS" };
  }

  // 3. Armar datos de actualización
  const updateData = operation === "SUB" ? { points: { decrement: amount } } : { points: { increment: amount } };

  // 4. Actualizar puntos
  try {
    await client.user.update({
      where: { id: userId },
      data: updateData,
    });
  } catch {
    throw { code: "UPDATE_NEXOPOINTS_FAIL" };
  }
}
