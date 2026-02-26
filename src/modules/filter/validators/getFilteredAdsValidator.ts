import { ValidationChain } from "express-validator";
import queryEntityIdValidator from "../../../validators/query/queryEntityValidator";
import queryAdPageValidator from "../../../validators/query/queryAdPageValidator";

// Valida los query params para el filtrado de ads en el panel de founder
const getFilteredAdsValidator: ValidationChain[] = [
  ...queryEntityIdValidator("id"), // id: si existe, debe ser un número positivo
  ...queryAdPageValidator, // page: si existe, debe ser uno de los valores permitidos
];

export default getFilteredAdsValidator;
