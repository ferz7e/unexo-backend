import prisma from "../../../config/prisma";
import { UpdateDonateDataDTO } from "../dtos/monetizationDtos";

export async function updateUserDonateData(id: number, data: UpdateDonateDataDTO) {
  const { aliasCbu, cafesitoUrl } = data;

  return prisma.user.update({
    where: { id },
    data: {
      // Solo se persisten campos permitidos y presentes en el request.
      ...(aliasCbu !== undefined ? { aliasCbu } : {}),
      ...(cafesitoUrl !== undefined ? { cafesitoUrl } : {}),
    },
  });
}
