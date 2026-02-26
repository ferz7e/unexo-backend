import findBannedEmail from "../../../repository/findBannedEmail";
import { createBannedEmail } from "../../../repository/createBannedEmail";
import { removeBannedEmail } from "../../../repository/removeBannedEmail";
import findUserByEmail from "../../../repository/findUserByEmail";

export default async function toggleBannedEmailService(email: string) {
  const user = await findUserByEmail(email);

  // No permite banear al founder
  if (user?.role === "founder") {
    throw { code: "CANNOT_BAN_FOUNDER" };
  }

  // Verifica si el email ya existe en la lista de baneados
  const existing = await findBannedEmail(email);

  // Si el email está baneado, se elimina de la lista
  if (existing) {
    await removeBannedEmail(email);
    return { action: "removed" };
  }

  // Si el email no está baneado, se agrega a la lista
  await createBannedEmail(email, "Agregado por administrador");
  return { action: "added" };
}
