import prisma from "../config/prisma";
import type { Prisma } from "@prisma/client";

// Crea un email baneado en la BD
export async function createBannedEmail(email: string, reason?: string) {
  return prisma.bannedEmail.create({
    data: { email, reason: reason ?? null }, // Si no se pasa reason, se guarda como null
  });
}

// Crea un email baneado usando una transacción existente
export async function createBannedEmailWithTx(tx: Prisma.TransactionClient, email: string, reason?: string) {
  return tx.bannedEmail.create({
    data: { email, reason: reason ?? null }, // Si no se pasa reason, se guarda como null
  });
}
