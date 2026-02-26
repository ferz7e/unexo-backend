import { body, ValidationChain } from "express-validator";

// Validador para el campo 'description' de contribuciones o aportes
const descriptionValidator: ValidationChain[] = [
  body("description")
    .trim() // Elimina espacios al inicio y fin
    .notEmpty() // Verifica que no esté vacío
    .withMessage("La descripción es obligatoria") // Mensaje si está vacío
    .isString() // Verifica que sea un string
    .withMessage("El tipo de dato debe ser un string") // Mensaje si no es string
    .isLength({ min: 40, max: 2000 }) // Verifica longitud mínima y máxima
    .withMessage("La descripción debe tener entre 40 y 2000 caracteres"), // Mensaje si no cumple la longitud
];

export default descriptionValidator;
