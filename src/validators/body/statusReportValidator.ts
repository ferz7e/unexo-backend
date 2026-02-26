import { body, ValidationChain } from "express-validator";
import { ReportStatus } from "@prisma/client";

// Validador para el campo 'status' de reportes, asegura que sea un valor válido de ReportStatus
const statusReportValidator: ValidationChain[] = [
  body("status")
    .notEmpty() // Verifica que no esté vacío
    .withMessage("El estado es obligatorio") // Mensaje si está vacío
    .isIn(Object.values(ReportStatus)) // Verifica que esté entre los valores válidos
    .withMessage(`Estado inválido. Valores permitidos: ${Object.values(ReportStatus).join(", ")}`), // Mensaje si no es válido
];

export default statusReportValidator;
