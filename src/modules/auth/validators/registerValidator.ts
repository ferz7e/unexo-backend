// Validador para el endpoint de registro de usuarios
// Verifica nombre, email, contraseña y confirmación de contraseña
import { ValidationChain } from "express-validator";
import emailValidator from "../../../validators/body/emailValidator";
import nameValidator from "../../../validators/body/nameValidator";
import passwordValidator from "../../../validators/body/passwordValidator";
import confirmPasswordValidator from "../../../validators/body/confirmPasswordValidator";

const registerValidator: ValidationChain[] = [
  ...nameValidator, // valida el nombre del usuario
  ...emailValidator, // valida el formato de email
  ...passwordValidator("password"), // valida la contraseña principal
  ...confirmPasswordValidator("password"), // valida confirmación de contraseña coincida con "password"
];

export default registerValidator;
