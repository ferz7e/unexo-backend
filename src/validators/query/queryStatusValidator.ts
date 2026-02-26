import { query, ValidationChain } from "express-validator";
import { ContributionStatus } from "@prisma/client";

// Validador para query param 'status' de contribuciones, opcional y debe ser un valor válido de ContributionStatus
const queryStatusValidator: ValidationChain[] = [
  query("status")
    .optional() // Campo opcional
    .isString() // Verifica que sea string
    .isIn(Object.values(ContributionStatus)) // Verifica que esté entre los valores válidos
    .withMessage(`Estado inválido. Valores permitidos: ${Object.values(ContributionStatus).join(", ")}`), // Mensaje si no es válido
];

export default queryStatusValidator;
