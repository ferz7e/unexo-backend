import { ValidationChain } from "express-validator";
import aliasCbuValidator from "../../../validators/body/aliasCbuValidator";
import cafesitoUrlValidator from "../../../validators/body/cafesitoUrlValidator";

/**
 * Validador general del endpoint:
 * - Valida aliasCbu (opcional)
 * - Valida cafesitoUrl (opcional)
 */
const updateDonateDataValidator: ValidationChain[] = [...aliasCbuValidator, ...cafesitoUrlValidator];

export default updateDonateDataValidator;
