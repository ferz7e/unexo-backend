import { ValidationChain } from "express-validator";
import pointsValidator from "../../../validators/body/pointsValidator";
import paramIdValidator from "../../../validators/params/paramIdValidator";

// Combina la validación del id por parámetro con la validación de puntos en el body
const updateNexopointsValidator: ValidationChain[] = [...paramIdValidator, ...pointsValidator];

export default updateNexopointsValidator;
