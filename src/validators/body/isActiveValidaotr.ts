import { body, ValidationChain } from "express-validator";

// Validador para el campo opcional 'isActive', asegura que sea booleano
const isActiveValidator: ValidationChain[] = [
  body("isActive")
    .optional() // No es obligatorio
    .trim() // Elimina espacios al inicio y fin
    .isBoolean() // Verifica que sea booleano
    .withMessage("Debe ser un valor booleano (true / false)") // Mensaje si no es booleano
    .toBoolean(), // Convierte el valor a booleano
];

export default isActiveValidator;
