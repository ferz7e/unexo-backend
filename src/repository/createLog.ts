import prisma from "../config/prisma";
import { LogType } from "@prisma/client";

export interface CreateLogDTO {
  type: LogType; // Tipo de log (ej. INFO, ERROR, WARNING)
  description: string; // Descripción del evento o acción
  userId?: number | null; // Usuario afectado, si aplica
  adminId?: number; // ID del administrador que ejecutó la acción, si aplica
  isSystem?: boolean; // Indica si el log es generado por el sistema, por defecto false
}

// Crea un registro de log en la base de datos
export const createLog = async (data: CreateLogDTO) => {
  return await prisma.log.create({
    data, // Inserta los datos recibidos en la tabla log
  });
};
