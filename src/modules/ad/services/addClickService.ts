import { incrementCurrentAdContractClickByAdId } from "../repositories/adRepository";

export const addClickService = async (adId: number) => {
  await incrementCurrentAdContractClickByAdId(adId);
};
