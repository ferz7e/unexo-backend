import { body, ValidationChain } from "express-validator";

// Validador para el campo 'reason' de reportes, asegura un entero entre 1 y 4
const reasonReportValidator: ValidationChain[] = [
  body("reason")
    .notEmpty() // Verifica que no esté vacío
    .withMessage("reason es obligatorio") // Mensaje si está vacío
    .isInt({ min: 1, max: 4 }) // Verifica que sea un entero entre 1 y 4
    .withMessage("reason debe ser un entero entre 1 y 4") // Mensaje si no cumple
    .toInt(), // Convierte el valor a número entero
];

export default reasonReportValidator;
