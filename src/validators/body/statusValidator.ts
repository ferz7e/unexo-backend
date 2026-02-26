import { body, ValidationChain } from "express-validator";
import { ContributionStatus } from "@prisma/client";

// Validador para el campo 'status' de contribuciones, asegura que sea un valor válido de ContributionStatus
const statusValidator: ValidationChain[] = [
  body("status")
    .notEmpty() // Verifica que no esté vacío
    .withMessage("El estado es obligatorio") // Mensaje si está vacío
    .isIn(Object.values(ContributionStatus)) // Verifica que esté entre los valores válidos
    .withMessage(`Estado inválido. Valores permitidos: ${Object.values(ContributionStatus).join(", ")}`), // Mensaje si no es válido
];

export default statusValidator;
