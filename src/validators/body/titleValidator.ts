import { body, ValidationChain } from "express-validator";

// Validador para el campo 'title' de contribuciones, asegura formato y longitud válidos
const titleValidator: ValidationChain[] = [
  body("title")
    .trim() // Elimina espacios al inicio y fin
    .notEmpty() // Verifica que no esté vacío
    .withMessage("El título es obligatorio") // Mensaje si está vacío
    .isString() // Verifica que sea un string
    .withMessage("El tipo de dato debe ser un string") // Mensaje si no es string
    .isLength({ min: 20, max: 80 }) // Verifica longitud mínima y máxima
    .withMessage("El título debe tener entre 20 y 80 caracteres"), // Mensaje si no cumple longitud
];

export default titleValidator;
