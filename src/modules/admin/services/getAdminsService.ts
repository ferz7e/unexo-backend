import { getAdmins } from "../repositories/adminRepository";
import findUserById from "../../../repository/findUserById";
import { GetAdminsResponseListDTO } from "../dtos/adminDtos";

export async function getAdminsService(founderId: number): Promise<GetAdminsResponseListDTO> {
  try {
    // Verifica que el solicitante exista y tenga rol de founder
    const founder = await findUserById(founderId);
    if (!founder || founder.role !== "founder") {
      throw { code: "UNAUTHORIZED_FOUNDER" };
    }

    // Recupera los administradores desde el repositorio
    const res = await getAdmins();

    // Normaliza la respuesta al DTO de salida
    const admins = res.map((a) => ({
      id: a.id,
      email: a.email,
      name: a.name,
      logsCount: a._count.logsPerformed,
    }));

    return admins;
  } catch {
    // Normaliza cualquier error a uno de dominio
    throw { code: "ADMINS_RECOVERY_FAILED" };
  }
}
