import { body, ValidationChain } from "express-validator";

// Validador para confirmar que 'confirmPassword' coincida con otro campo (ej. 'password')
const confirmPasswordValidator = (referenceField: string): ValidationChain[] => [
  body("confirmPassword")
    .trim() // Elimina espacios al inicio y fin
    .notEmpty() // Verifica que no esté vacío
    .withMessage("Debe confirmar la contraseña") // Mensaje si está vacío
    .custom((value, { req }) => value === req.body[referenceField]), // Verifica que coincida con el campo de referencia
];

export default confirmPasswordValidator;
