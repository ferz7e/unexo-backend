// Validador para el endpoint de verificación de registro (/register/verify/:id)
// Se asegura que el ID en params sea válido y que el token exista en el body
import { ValidationChain } from "express-validator";
import requiredValidator from "../../../validators/body/requiredValidator";
import paramIdValidator from "../../../validators/params/paramIdValidator";

const registerVerifyValidator: ValidationChain[] = [
  ...paramIdValidator, // valida que el ID en params sea un número válido
  ...requiredValidator("token"), // valida que el token esté presente en el body
];

export default registerVerifyValidator;
