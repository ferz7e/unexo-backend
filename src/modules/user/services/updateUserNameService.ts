import { updateUserName } from "../repositories/userRepository";
import type { SessionDataResponseDTO } from "../../../types/SessionData";

export default async function updateUserNameService(userId: number, name: string): Promise<SessionDataResponseDTO> {
  try {
    // Actualiza el nombre del usuario en base de datos
    const user = await updateUserName(userId, name);

    // Verifica que el usuario exista luego de la actualización
    if (!user) {
      throw { code: "USER_NOT_FOUND" };
    }

    // Devuelve solo los datos necesarios para la sesión
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      strikes: user.strikes,
      profilePhoto: user.profilePhoto ?? null,
      role: user.role,
      points: user.points ?? 0,
      aliasCbu: user.aliasCbu ?? null,
      cafesitoUrl: user.cafesitoUrl ?? null,
    };
  } catch (error: any) {
    // Propaga el error si el usuario no existe
    if (error.code === "USER_NOT_FOUND") {
      throw error;
    }

    // Error genérico al actualizar el nombre del usuario
    throw { code: "UPDATE_USER_NAME_FAILED" };
  }
}
