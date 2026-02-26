import { ValidationChain } from "express-validator";
import paramIdValidator from "../../../validators/params/paramIdValidator";
import priceValidator from "../../../validators/body/priceValidator";
import statusAdContractValidator from "../../../validators/body/statusAdContractValidator";

// Conjunto de validaciones para la edición de anuncios
const updateAdContractValidator: ValidationChain[] = [
  ...paramIdValidator, // Valida el id del anuncio recibido por params
  ...priceValidator(), // Valida que el precio sea valido
  ...statusAdContractValidator, //Valida que el status sea un valor valido
];

export default updateAdContractValidator;
