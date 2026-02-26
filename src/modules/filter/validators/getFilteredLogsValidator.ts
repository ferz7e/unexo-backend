import { ValidationChain } from "express-validator";
import queryEntityIdValidator from "../../../validators/query/queryEntityValidator";
import queryLogTypeValidator from "../../../validators/query/queryLogTypeValidator";
import pageValidator from "../../../validators/query/pageValidator";

// Valida los query params para filtrar logs por el founder
const getFilteredLogsValidator: ValidationChain[] = [
  ...queryEntityIdValidator("id"), // id: si existe, debe ser número positivo
  ...queryLogTypeValidator, // type: si existe, debe ser uno de los tipos válidos de log
  ...pageValidator("page"), // page: debe ser un número positivo si existe
];

export default getFilteredLogsValidator;
