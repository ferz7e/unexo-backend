import { body, ValidationChain } from "express-validator";

/**
 * Validador para el campo aliasCbu.
 *
 * Reglas:
 * - Es opcional (puede ser undefined o null).
 * - Si se envía, debe tener entre 2 y 40 caracteres.
 * - Se permiten cualquier tipo de caracteres (no se restringen signos).
 * - Se eliminan espacios al inicio y al final antes de validar.
 */
const aliasCbuValidator: ValidationChain[] = [
  body("aliasCbu")
    .optional({ nullable: true }) // Permite que el campo no exista o sea null
    .trim() // Elimina espacios laterales antes de validar longitud
    .isLength({ min: 2, max: 40 }) // Longitud mínima 2, máxima 40
    .withMessage("El alias CBU debe tener entre 2 y 40 caracteres."),
];

export default aliasCbuValidator;
