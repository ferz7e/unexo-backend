import { Router } from "express";

// Instancia del router de Express
const router = Router();

// Importamos validadores
import updateAdValidator from "../validators/updateAdValidator";
import paramIdValidator from "../../../validators/params/paramIdValidator";
import addAdContractValidator from "../validators/addAdContractValidator";
import updateAdContractValidator from "../validators/updateAdContractValidator";

// Importamos middlewares
import isAuthenticated from "../../../middlewares/isAuthenticated";
import checkIsFounder from "../../../middlewares/checkIsFounder";
import validateRequest from "../../../middlewares/validateRequest";

// Importamos controladores
import updateAdController from "../controllers/updateAdController";
import getAdsController from "../controllers/getAdsController";
import { addClickController } from "../controllers/addClickController";
import { addAdContractController } from "../controllers/addAdContractController";
import { updateAdContractController } from "../controllers/updateAdContractController";
import { extendAdContractController } from "../controllers/extendAdContractController";
// Definición de rutas del módulo Ads

router.patch("/:id", isAuthenticated, checkIsFounder, updateAdValidator, validateRequest, updateAdController); // Founder: edita un anuncio
router.get("/", getAdsController); // Público: obtiene anuncios activos para renderizado en la UI
router.post("/click/:id", paramIdValidator, addClickController); // Público: añade un click asociado a un contrato de anuncio
router.post(
  "/contract/:id",
  isAuthenticated,
  checkIsFounder,
  addAdContractValidator,
  validateRequest,
  addAdContractController
); //Founder: Agrega un contrato para un ad
router.patch(
  "/contract/:id",
  isAuthenticated,
  checkIsFounder,
  updateAdContractValidator,
  validateRequest,
  updateAdContractController
); //Founder: Edita un contrato
router.patch(
  "/contract/extend/:id",
  isAuthenticated,
  checkIsFounder,
  paramIdValidator,
  validateRequest,
  extendAdContractController
); //Founder: Extiende un contrato
export default router;
