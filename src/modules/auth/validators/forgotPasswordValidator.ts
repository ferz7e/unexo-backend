// Validador para el endpoint de "olvidé mi contraseña"
// Aplica las validaciones definidas para el campo email
import { ValidationChain } from "express-validator";
import emailValidator from "../../../validators/body/emailValidator";

const forgotPasswordValidator: ValidationChain[] = [
  ...emailValidator, // valida que el email tenga formato correcto
];

export default forgotPasswordValidator;
