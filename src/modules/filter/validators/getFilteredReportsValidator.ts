import { ValidationChain } from "express-validator";
import queryEntityIdValidator from "../../../validators/query/queryEntityValidator";
import queryReportStatusValidator from "../../../validators/query/queryReportStatusValidator";
import pageValidator from "../../../validators/query/pageValidator";

// Valida los query params para filtrar reportes en el panel de admin
const getFilteredReportsValidator: ValidationChain[] = [
  ...queryEntityIdValidator("id"), // id: si existe, debe ser número positivo
  ...queryEntityIdValidator("contributionId"), // contributionId: si existe, debe ser número positivo
  ...queryEntityIdValidator("reason"), // reason: si existe, debe ser número positivo
  ...queryReportStatusValidator, // reportStatus: si existe, debe ser un string literal válido
  ...pageValidator("page"), // page: debe ser un número positivo si existe
];

export default getFilteredReportsValidator;
