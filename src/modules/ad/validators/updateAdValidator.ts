import { ValidationChain } from "express-validator";
import paramIdValidator from "../../../validators/params/paramIdValidator";
import isActiveValidator from "../../../validators/body/isActiveValidaotr";
import urlFieldValidator from "../../../validators/body/urlFieldValidator";

// Conjunto de validaciones para la edición de anuncios
const updateAdValidator: ValidationChain[] = [
  ...paramIdValidator, // Valida el id del anuncio recibido por params
  urlFieldValidator("imageDesktop"), // Valida la URL de la imagen desktop si está presente
  urlFieldValidator("imageMobile"), // Valida la URL de la imagen mobile si está presente
  urlFieldValidator("targetUrl"), // Valida la URL de destino si está presente
  ...isActiveValidator, // Valida el estado activo/inactivo si está presente
];

export default updateAdValidator;
