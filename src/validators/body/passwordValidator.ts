import { body, ValidationChain } from "express-validator";

// Validador genérico para contraseñas, asegura complejidad mínima
const passwordValidator = (field: string): ValidationChain[] => [
  body(field)
    .trim() // Elimina espacios al inicio y fin
    .notEmpty() // Verifica que no esté vacío
    .withMessage(`El campo "${field}" no puede estar vacío`) // Mensaje si está vacío
    .isLength({ min: 8, max: 64 }) // Verifica longitud mínima y máxima
    .withMessage(`El campo "${field}" debe tener entre 8 y 64 caracteres`) // Mensaje si no cumple longitud
    .matches(/[0-9]/) // Debe contener al menos un número
    .withMessage(`El campo "${field}" debe contener al menos un número`) // Mensaje si no cumple
    .matches(/[A-Z]/) // Debe contener al menos una letra mayúscula
    .withMessage(`El campo "${field}" debe contener al menos una letra mayúscula`) // Mensaje si no cumple
    .matches(/[a-z]/) // Debe contener al menos una letra minúscula
    .withMessage(`El campo "${field}" debe contener al menos una letra minúscula`) // Mensaje si no cumple
    .matches(/[@$!%*?&#._-]/) // Debe contener al menos un carácter especial
    .withMessage(`El campo "${field}" debe contener al menos un carácter especial (@$!%*?&#._-)`), // Mensaje si no cumple
];

export default passwordValidator;
