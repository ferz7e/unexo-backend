import { Prisma } from "@prisma/client";
import findUserById from "../../../repository/findUserById";
import type { SessionDataResponseDTO } from "../../../types/SessionData";
import { UpdateDonateDataDTO } from "../dtos/monetizationDtos";
import { updateUserDonateData } from "../repositories/monetizationRepository";

export default async function updateDonateDataService(
  data: UpdateDonateDataDTO,
  userId: number,
): Promise<SessionDataResponseDTO> {
  // Verifica que el usuario exista antes de intentar actualizar.
  const user = await findUserById(userId);

  if (!user) {
    throw { code: "USER_NOT_FOUND" };
  }

  // Evita updates vacíos (PATCH sin campos válidos).
  if (Object.keys(data).length === 0) {
    throw { code: "EMPTY_DONATE_DATA" };
  }

  try {
    const updatedUser = await updateUserDonateData(userId, data);

    return {
      id: updatedUser.id,
      name: updatedUser.name,
      email: updatedUser.email,
      strikes: updatedUser.strikes,
      profilePhoto: updatedUser.profilePhoto ?? null,
      role: updatedUser.role,
      points: updatedUser.points ?? 0,
      aliasCbu: updatedUser.aliasCbu ?? null,
      cafesitoUrl: updatedUser.cafesitoUrl ?? null,
    };
  } catch (error: unknown) {
    // Prisma retorna P2025 cuando el registro objetivo no existe.
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
      throw { code: "USER_NOT_FOUND" };
    }

    // Error de forma/tipo de datos enviados al update.
    if (error instanceof Prisma.PrismaClientValidationError) {
      throw { code: "INVALID_DONATE_DATA" };
    }

    throw { code: "UPDATE_DONATE_DATA_FAIL" };
  }
}
