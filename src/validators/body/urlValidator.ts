import { body, ValidationChain } from "express-validator";

// Validador específico para URLs de Google Drive, obligatorio y con longitud máxima
const urlValidator: ValidationChain[] = [
  body("url")
    .trim()
    .notEmpty()
    .withMessage("El link de Google Drive es obligatorio")
    .isURL()
    .withMessage("El link de Google Drive debe ser una URL válida")
    .matches(/^https?:\/\/(www\.)?(drive|docs)\.google\.com\/.+\/d\/[a-zA-Z0-9_-]+/)
    .withMessage("El link debe ser un link válido de Google Drive o Docs con ID")
    .isLength({ max: 2000 })
    .withMessage("El link de Google Drive no puede superar los 2000 caracteres"),
];
export default urlValidator;
