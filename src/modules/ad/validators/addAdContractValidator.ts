import { ValidationChain } from "express-validator";
import paramIdValidator from "../../../validators/params/paramIdValidator";
import entityIdValidator from "../../../validators/body/entityIdValidator";
import priceValidator from "../../../validators/body/priceValidator";

// Conjunto de validaciones para la edición de anuncios
const addAdContractValidator: ValidationChain[] = [
  ...paramIdValidator, // Valida el id del anuncio recibido por params
  ...entityIdValidator("advertiserId"), // Valida que el id sea valido
  ...priceValidator(), // Valida que el precio sea valido
];

export default addAdContractValidator;
