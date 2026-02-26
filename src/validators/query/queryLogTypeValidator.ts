import { query, ValidationChain } from "express-validator";
import { LogType } from "@prisma/client";

// Validador para query param 'type' de logs, opcional y debe ser un valor válido de LogType
const queryLogTypeValidator: ValidationChain[] = [
  query("type")
    .optional() // Campo opcional
    .isString() // Verifica que sea string
    .isIn(Object.values(LogType)) // Verifica que esté entre los valores válidos de LogType
    .withMessage(`Estado inválido. Valores permitidos: ${Object.values(LogType).join(", ")}`), // Mensaje si no es válido
];

export default queryLogTypeValidator;
