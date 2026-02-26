import { query, ValidationChain } from "express-validator";

// Validador para query param 'strikes', opcional y debe ser un entero entre 0 y 2
const queryStrikesValidator: ValidationChain[] = [
  query("strikes")
    .optional() // Campo opcional
    .isInt({ min: 0, max: 2 }) // Verifica que sea un entero entre 0 y 2
    .withMessage("strikes debe ser un entero entre 0 y 2") // Mensaje si no cumple
    .toInt(), // Convierte el valor a número
];

export default queryStrikesValidator;
