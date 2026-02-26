import { body, ValidationChain } from "express-validator";

/**
 * Validador para el campo cafesitoUrl.
 *
 * Reglas:
 * - Es opcional (puede ser undefined o null).
 * - Debe comenzar con https://cafecito.app/
 * - Debe tener un identificador válido luego del dominio.
 * - No se permiten espacios.
 */
const cafesitoUrlValidator: ValidationChain[] = [
  body("cafesitoUrl")
    .optional({ nullable: true }) // Permite que el campo no exista o sea null
    .trim()
    .isLength({ max: 255 })
    .withMessage("El enlace de Cafecito no puede superar los 255 caracteres.")
    .matches(/^https:\/\/cafecito\.app\/[a-zA-Z0-9._-]+$/)
    .withMessage("El enlace debe tener el formato https://cafecito.app/usuario"),
];

export default cafesitoUrlValidator;
