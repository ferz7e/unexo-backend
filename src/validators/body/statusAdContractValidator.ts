import { body, ValidationChain } from "express-validator";
import { AdContractStatus } from "@prisma/client";

// Validador para el campo 'status' de reportes, asegura que sea un valor válido de AdContractStatus
const statusAdContractValidator: ValidationChain[] = [
  body("status")
    .notEmpty() // Verifica que no esté vacío
    .withMessage("El estado es obligatorio") // Mensaje si está vacío
    .isIn(Object.values(AdContractStatus)) // Verifica que esté entre los valores válidos
    .withMessage(`Estado inválido. Valores permitidos: ${Object.values(AdContractStatus).join(", ")}`), // Mensaje si no es válido
];

export default statusAdContractValidator;
