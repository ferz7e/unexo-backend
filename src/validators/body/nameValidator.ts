import { body, ValidationChain } from "express-validator";

// Validador para el campo 'name'
const nameValidator: ValidationChain[] = [
  body("name")
    .trim() // Elimina espacios al inicio y fin
    .notEmpty() // Verifica que no esté vacío
    .withMessage("El nombre no puede estar vacío") // Mensaje si está vacío
    .isString() // Verifica que sea un string
    .withMessage("El tipo de dato debe ser un string") // Mensaje si no es string
    .matches(/^[A-Za-zÁÉÍÓÚáéíóúÑñ0-9\s]+$/) // Solo letras, números y espacios
    .withMessage("El nombre solo puede contener letras, números y espacios") // Mensaje si no cumple el patrón
    .isLength({ min: 2, max: 40 }) // Verifica longitud mínima y máxima
    .withMessage("El nombre debe tener entre 2 y 40 caracteres"), // Mensaje si no cumple la longitud
];

export default nameValidator;
