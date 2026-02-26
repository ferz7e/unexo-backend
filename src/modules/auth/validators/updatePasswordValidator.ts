// Validador para el endpoint de actualización de contraseña (/password PATCH)
// Se asegura que la nueva contraseña cumpla los criterios de seguridad y que confirmPassword coincida
import { ValidationChain } from "express-validator";
import passwordValidator from "../../../validators/body/passwordValidator";
import confirmPasswordValidator from "../../../validators/body/confirmPasswordValidator";

const updatePasswordValidator: ValidationChain[] = [
  ...passwordValidator("newPassword"), // valida la nueva contraseña
  ...confirmPasswordValidator("newPassword"), // valida que confirmPassword coincida con newPassword
];

export default updatePasswordValidator;
