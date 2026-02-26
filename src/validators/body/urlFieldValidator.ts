import { body, ValidationChain } from "express-validator";

// Validador genérico para campos de URL, opcional y con longitud máxima
const urlFieldValidator = (field: string): ValidationChain =>
  body(field)
    .optional({ nullable: true }) // Campo opcional y puede ser null
    .trim() // Elimina espacios al inicio y fin
    .isURL() // Verifica que sea una URL válida
    .withMessage(`${field} debe ser una URL válida`) // Mensaje si no es URL
    .isLength({ max: 500 }) // Verifica longitud máxima
    .withMessage(`${field} no puede superar los 500 caracteres`); // Mensaje si excede longitud

export default urlFieldValidator;
