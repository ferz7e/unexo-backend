import { body, ValidationChain } from "express-validator";

// Validador genérico para IDs de entidades, asegura que sean enteros positivos
const entityIdValidator = (field: string): ValidationChain[] => [
  body(field)
    .trim() // Elimina espacios al inicio y fin
    .notEmpty() // Verifica que no esté vacío
    .withMessage(`El ID de ${field} es obligatorio`) // Mensaje si está vacío
    .isInt({ min: 1 }) // Verifica que sea un número entero positivo
    .withMessage(`El ID de ${field} debe ser un número positivo`) // Mensaje si no es válido
    .toInt(), // Convierte el valor a número entero
];

export default entityIdValidator;
