import { ValidationChain } from "express-validator"; // Tipo de validator de Express
import statusReportValidator from "../../../validators/body/statusReportValidator"; // Valida el campo 'status' del reporte
import paramIdValidator from "../../../validators/params/paramIdValidator"; // Valida que el parámetro 'id' sea un número positivo

// Array de validaciones para actualizar el status de un reporte
const updateStatusContributionValidator: ValidationChain[] = [
  ...paramIdValidator, // Validar que el parámetro 'id' exista y sea válido
  ...statusReportValidator, // Validar que el campo 'status' sea correcto
];

export default updateStatusContributionValidator; // Exportar validator para rutas
