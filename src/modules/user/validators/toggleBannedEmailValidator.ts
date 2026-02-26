import { ValidationChain } from "express-validator";
import emailValidator from "../../../validators/body/emailValidator";

// Reutiliza la validación de email para endpoints de asignación/remoción de rol admin
const toggleBannedEmailValidator: ValidationChain[] = [...emailValidator];

export default toggleBannedEmailValidator;
