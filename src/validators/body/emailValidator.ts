import { body, ValidationChain } from "express-validator";

// Validador para el campo 'email'
const emailValidator: ValidationChain[] = [
  body("email")
    .trim() // Elimina espacios al inicio y fin
    .isEmail() // Verifica que sea un correo válido
    .withMessage("El correo electrónico debe ser válido"), // Mensaje si no es válido
];

export default emailValidator;
