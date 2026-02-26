import { ValidationChain } from "express-validator"; // Tipo de validator de Express
import descriptionValidator from "../../../validators/body/descriptionValidator"; // Valida la descripción del reporte
import entityIdValidator from "../../../validators/body/entityIdValidator"; // Valida que el ID de la contribución sea un número positivo
import reasonReportValidator from "../../../validators/body/reasonReportValidator"; // Valida que el motivo del reporte sea válido

// Array de validaciones para la creación de reportes
const createReportValidator: ValidationChain[] = [
  ...entityIdValidator("id"), // Validar que 'id' de contribución sea válido
  ...descriptionValidator, // Validar que la descripción cumpla las reglas
  ...reasonReportValidator, // Validar que el 'reason' sea correcto
];

export default createReportValidator; // Exportar validator para rutas
