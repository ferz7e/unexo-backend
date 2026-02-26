import { ValidationChain } from "express-validator";
import queryEntityIdValidator from "../../../validators/query/queryEntityValidator";
import queryStrikesValidator from "../../../validators/query/queryStrikesValidator";
import pageValidator from "../../../validators/query/pageValidator";

// Valida los query params para el filtrado de usuarios en el panel de admin
const getFilteredAdminUsersValidator: ValidationChain[] = [
  ...queryEntityIdValidator("id"), // id: debe ser número positivo si existe
  ...queryStrikesValidator, // strikes: debe ser número positivo si existe
  ...pageValidator("page"), // page: debe ser un número positivo si existe
];

export default getFilteredAdminUsersValidator;
