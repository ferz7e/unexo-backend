import { ValidationChain } from "express-validator";
import nameValidator from "../../../validators/body/titleValidator";
import descriptionValidator from "../../../validators/body/descriptionValidator";
import urlValidator from "../../../validators/body/urlValidator";
import isActiveValidator from "../../../validators/body/isActiveValidaotr";
import paramIdValidator from "../../../validators/params/paramIdValidator";

const updateContributionValidator: ValidationChain[] = [
  ...paramIdValidator, // Valida que el ID de la contribución en los parámetros sea un número positivo
  ...nameValidator, // Valida que el título cumpla los criterios establecidos
  ...descriptionValidator, // Valida la descripción de la contribución
  ...urlValidator, // Valida que la URL sea de Google Drive y tenga formato correcto
  ...isActiveValidator, // Valida que el campo isActive sea booleano si está presente
];

export default updateContributionValidator; // Exporta el array de validaciones
