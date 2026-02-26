import { query, ValidationChain } from "express-validator";

// Validador genérico para query params de IDs, opcional y solo números positivos
const queryEntityIdValidator = (field: string): ValidationChain[] => [
  query(field)
    .optional() // Campo opcional
    .matches(/^\d+$/) // Verifica que sea un número positivo
    .withMessage(`La query ${field} debe ser un numero positivo`), // Mensaje si no cumple
];

export default queryEntityIdValidator;
