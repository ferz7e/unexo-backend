import nameValidator from "../../../validators/body/nameValidator";
import { ValidationChain } from "express-validator";

// Reutiliza el validador de nombre para el endpoint de actualización de nombre de usuario
const updateUserNameValidator: ValidationChain[] = [...nameValidator];

export default updateUserNameValidator;
