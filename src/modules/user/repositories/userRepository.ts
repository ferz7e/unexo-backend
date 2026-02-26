import prisma from "../../../config/prisma";
import type { Prisma } from "@prisma/client";

// actualiza los datos de un usuario
export async function updateUserName(userId: number, name: string) {
  return prisma.user.update({
    // condición para identificar al usuario a actualizar
    where: { id: userId },
    // datos que se actualizan en el registro
    data: { name },
  });
}

// elimina un usuario
export async function deleteUserById(userId: number) {
  // elimina el usuario según su id
  return prisma.user.delete({ where: { id: userId } });
}

// elimina un usuario usando una transacción
export async function deleteUserByIdWithTx(tx: Prisma.TransactionClient, userId: number) {
  // elimina el usuario dentro del contexto transaccional
  return tx.user.delete({ where: { id: userId } });
}

// agrega un strike usando una transacción
export async function addUserStrikeWithTx(tx: Prisma.TransactionClient, userId: number) {
  return tx.user.update({
    // usuario al que se le suma el strike
    where: { id: userId },
    data: {
      // incrementa el contador de strikes en 1
      strikes: { increment: 1 },
    },
  });
}

// elimina un strike
export async function removeUserStrike(userId: number) {
  return prisma.user.update({
    // usuario al que se le quita el strike
    where: { id: userId },
    data: {
      // decrementa el contador de strikes en 1
      strikes: {
        decrement: 1,
      },
    },
  });
}

// actualiza los nexopoints de un usuario
export async function updateNexopoints(userId: number, points: number) {
  return prisma.user.update({
    // usuario a actualizar
    where: { id: userId },
    // nuevos puntos asignados
    data: { points },
  });
}

// asigna permiso (rol) de administrador
export async function addAdminRole(email: string) {
  return prisma.user.update({
    // busca el usuario por email
    where: { email: email },
    data: {
      // establece el rol como administrador
      role: "admin",
    },
  });
}

// le quita el permiso (rol) de administrador y lo vuelve usuario
export async function removeAdminRole(email: string) {
  return prisma.user.update({
    // busca el usuario por email
    where: { email: email },
    data: {
      // establece el rol como usuario estándar
      role: "user",
    },
  });
}
