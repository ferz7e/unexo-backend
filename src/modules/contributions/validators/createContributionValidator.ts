import { ValidationChain } from "express-validator";
import titleValidator from "../../../validators/body/titleValidator";
import descriptionValidator from "../../../validators/body/descriptionValidator";
import urlValidator from "../../../validators/body/urlValidator";
import entityIdValidator from "../../../validators/body/entityIdValidator";

const createContributionValidator: ValidationChain[] = [
  ...titleValidator, // Valida que el título cumpla los criterios establecidos
  ...descriptionValidator, // Valida la descripción de la contribución
  ...urlValidator, // Valida que la URL sea de Google Drive y tenga formato correcto
  ...entityIdValidator("typeId"), // Valida que typeId exista y sea un número positivo
  ...entityIdValidator("facultyId"), // Valida que facultyId exista y sea un número positivo
  ...entityIdValidator("degreeId"), // Valida que degreeId exista y sea un número positivo
  ...entityIdValidator("yearId"), // Valida que yearId exista y sea un número positivo
  ...entityIdValidator("subjectId"), // Valida que subjectId exista y sea un número positivo
];

export default createContributionValidator; // Exporta el array de validaciones
