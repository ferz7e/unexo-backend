import { ValidationChain } from "express-validator";
import statusValidator from "../../../validators/body/statusValidator";
import paramIdValidator from "../../../validators/params/paramIdValidator";

const updateStatusContributionValidator: ValidationChain[] = [
  ...paramIdValidator, // Valida que el parámetro ID de la contribución exista y sea válido
  ...statusValidator, // Valida que el campo status cumpla con los valores permitidos
];

export default updateStatusContributionValidator; // Exporta el array de validaciones
