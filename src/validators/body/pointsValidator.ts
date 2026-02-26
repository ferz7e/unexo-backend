import { body, ValidationChain } from "express-validator";

// Validador para el campo 'points', asegura un entero positivo entre 1 y 999
const pointsValidator: ValidationChain[] = [
  body("points")
    .notEmpty() // Verifica que no esté vacío
    .withMessage("El campo no puede estar vacío") // Mensaje si está vacío
    .isInt({ min: 1, max: 999 }) // Verifica que sea un entero positivo <1000
    .withMessage("Debe ser un número entero positivo menor a 1000") // Mensaje si no cumple
    .toInt(), // Convierte el valor a número entero
];

export default pointsValidator;
