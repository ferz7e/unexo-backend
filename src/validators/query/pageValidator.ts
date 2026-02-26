import { query, ValidationChain } from "express-validator"; // Importa las funciones y tipos necesarios de express-validator

// Función que devuelve un array de validaciones para un query param numérico opcional (por defecto "page")
const pageValidator = (field: string = "page"): ValidationChain[] => [
  query(field) // Aplica la validación al query param cuyo nombre se pasa como 'field'
    .optional() // Permite que el campo sea opcional; no lanza error si no está presente
    .matches(/^\d+$/) // Verifica que, si existe, sea un número entero positivo
    .withMessage(`La query ${field} debe ser un número positivo`), // Mensaje de error personalizado si no cumple la validación
];

export default pageValidator; // Exporta la función para poder usarla en otros validadores
