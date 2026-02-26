import { body, ValidationChain } from "express-validator";

// Validador genérico para campos obligatorios, asegura que no estén vacíos
const requiredValidator = (field: string): ValidationChain[] => [
  body(field)
    .trim() // Elimina espacios al inicio y fin
    .notEmpty() // Verifica que no esté vacío
    .withMessage(`El field "${field}" no puede estar vacío`), // Mensaje si está vacío
];

export default requiredValidator;
