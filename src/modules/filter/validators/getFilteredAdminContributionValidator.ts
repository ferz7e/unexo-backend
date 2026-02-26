import { ValidationChain } from "express-validator";
import queryEntityIdValidator from "../../../validators/query/queryEntityValidator";
import queryStatusValidator from "../../../validators/query/queryStatusValidator";
import pageValidator from "../../../validators/query/pageValidator";

// Valida los query params para el filtrado de contribuciones en el panel de admin
const getFilteredAdminContributionsValidator: ValidationChain[] = [
  ...queryEntityIdValidator("id"), // id: debe ser número positivo si existe
  ...queryStatusValidator, // status: debe ser un string válido si existe
  ...pageValidator("page"), // page: debe ser un número positivo si existe
];

export default getFilteredAdminContributionsValidator;
