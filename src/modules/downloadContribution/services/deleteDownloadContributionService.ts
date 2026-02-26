import { deleteDownloadContribution } from "../repositories/downloadContributionRepository";
import { findDownloadContributionByIdLite } from "../../../repository/findDownloadContributionByIdLite";

export const deleteDownloadContributionService = async (downloadId: number) => {
  const existingDownloadContribution = await findDownloadContributionByIdLite(downloadId); // Verifica si la descarga existe
  if (!existingDownloadContribution) {
    throw { code: "NOT_FOUND" }; // Error si no existe
  }
  try {
    await deleteDownloadContribution(downloadId); // Elimina la descarga
  } catch (error: any) {
    throw { code: "DELETE_DOWNLOAD_CONTRIBUTION_FAIL" }; // Error si falla la eliminación
  }
};
