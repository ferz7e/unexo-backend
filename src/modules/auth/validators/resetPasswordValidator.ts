// Validador para el endpoint de restablecimiento de contraseña (/password/reset)
// Se asegura que exista un token válido y que la nueva contraseña cumpla las reglas
import { ValidationChain } from "express-validator";
import requiredValidator from "../../../validators/body/requiredValidator";
import passwordValidator from "../../../validators/body/passwordValidator";
import confirmPasswordValidator from "../../../validators/body/confirmPasswordValidator";

const resetPasswordValidator: ValidationChain[] = [
  ...requiredValidator("token"), // valida que el token esté presente en el body
  ...passwordValidator("newPassword"), // valida que la nueva contraseña cumpla los criterios de seguridad
  ...confirmPasswordValidator("newPassword"), // valida que confirmPassword coincida con newPassword
];

export default resetPasswordValidator;
