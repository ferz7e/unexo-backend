import { ValidationChain } from "express-validator";
import queryEntityIdValidator from "../../../validators/query/queryEntityValidator";
import pageValidator from "../../../validators/query/pageValidator";

// Valida los query params para filtrar contribuciones visibles por el usuario
const getFilteredContributionsValidator: ValidationChain[] = [
  ...queryEntityIdValidator("type"), // type: si existe, debe ser número positivo
  ...queryEntityIdValidator("faculty"), // faculty: si existe, debe ser número positivo
  ...queryEntityIdValidator("degree"), // degree: si existe, debe ser número positivo
  ...queryEntityIdValidator("academicYear"), // academicYear: si existe, debe ser número positivo
  ...queryEntityIdValidator("subject"), // subject: si existe, debe ser número positivo
  ...pageValidator("page"), // page: debe ser un número positivo si existe
];

export default getFilteredContributionsValidator;
