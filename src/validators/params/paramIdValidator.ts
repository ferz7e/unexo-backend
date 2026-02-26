import { param, ValidationChain } from "express-validator";

// Validador para el parámetro 'id' en rutas, asegura que sea un entero positivo
const paramIdValidator: ValidationChain[] = [
  param("id")
    .notEmpty() // Verifica que no esté vacío
    .withMessage("El id es requerido") // Mensaje si está vacío
    .toInt() // Convierte el valor a entero
    .isInt({ gt: 0 }) // Verifica que sea un entero positivo
    .withMessage("El parámetro 'id' debe ser un número entero positivo"), // Mensaje si no cumple
];

export default paramIdValidator;
