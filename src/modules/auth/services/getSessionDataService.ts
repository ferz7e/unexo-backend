import { findUserSessionDataById } from "../repositories/authRepository";

const getSessionDataService = async (userId: number) => {
  // Recupera los datos de sesión del usuario por su ID
  const user = await findUserSessionDataById(userId);

  if (!user) {
    throw { code: "USER_NOT_FOUND" };
  }

  // Mapea los datos obtenidos al DTO de respuesta esperado
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    profilePhoto: user.profilePhoto ?? null,
    role: user.role,
    points: user.points ?? 0,
    strikes: user.strikes ?? 0,
    aliasCbu: user.aliasCbu ?? null,
    cafesitoUrl: user.cafesitoUrl ?? null,
  };
};

export default getSessionDataService;
