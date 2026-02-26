// Validador para el endpoint de login
// Aplica validaciones para los campos email y password
import { ValidationChain } from "express-validator";
import emailValidator from "../../../validators/body/emailValidator";
import passwordValidator from "../../../validators/body/passwordValidator";

const loginValidator: ValidationChain[] = [
  ...emailValidator, // valida formato de email
  ...passwordValidator("password"), // valida contraseña según reglas definidas
];

export default loginValidator;
