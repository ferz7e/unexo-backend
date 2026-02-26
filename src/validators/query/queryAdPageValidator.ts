import { query, ValidationChain } from "express-validator";
import { AdPage } from "@prisma/client";

// Validador para el query param 'page' de anuncios, opcional y con valores válidos de AdPage
const queryAdPageValidator: ValidationChain[] = [
  query("page")
    .optional() // Campo opcional
    .isString() // Verifica que sea string
    .isIn(Object.values(AdPage)) // Verifica que esté entre los valores válidos de AdPage
    .withMessage(`Página inválida. Valores permitidos: ${Object.values(AdPage).join(", ")}`), // Mensaje si no es válido
];

export default queryAdPageValidator;
