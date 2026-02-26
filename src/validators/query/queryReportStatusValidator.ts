import { query, ValidationChain } from "express-validator";
import { ReportStatus } from "@prisma/client";

// Validador para query param 'reportStatus', opcional y debe ser un valor válido de ReportStatus
const queryReportStatusValidator: ValidationChain[] = [
  query("reportStatus")
    .optional() // Campo opcional
    .isString() // Verifica que sea string
    .isIn(Object.values(ReportStatus)) // Verifica que esté entre los valores válidos de ReportStatus
    .withMessage(`Estado inválido. Valores permitidos: ${Object.values(ReportStatus).join(", ")}`), // Mensaje si no es válido
];

export default queryReportStatusValidator;
