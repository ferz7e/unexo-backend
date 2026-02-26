import { Router } from "express";

// Creamos una instancia del router de Express
const router = Router();

// Controllers
import getFilteredContributionsController from "../controllers/getFilteredContributionsController";
import getFilteredAdminContributionsController from "../controllers/getFilteredAdminContributionController";
import getFilteredAdminUsersController from "../../filter/controllers/getFilteredAdminUsersController";
import getFilteredReportsController from "../controllers/getFilteredReportsController";
import getFilteredFounderLogsController from "../controllers/getFilteredFounderLogsController";
import getFilteredFounderAdsController from "../controllers/getFilteredFounderAdsController";

// Validators
import getFilteredContributionsValidator from "../validators/getFilteredContributionsValidator";
import getFilteredAdminContributionsValidator from "../validators/getFilteredAdminContributionValidator";
import getFilteredAdminUsersValidator from "../validators/getFilteredAdminUsersValidator";
import getFilteredReportsValidator from "../validators/getFilteredReportsValidator";
import getFilteredAdsValidator from "../validators/getFilteredAdsValidator";
import getFilteredLogsValidator from "../validators/getFilteredLogsValidator";

// Middlewares
import validateRequest from "../../../middlewares/validateRequest";
import checkIsAdmin from "../../../middlewares/checkIsAdmin";
import checkIsFounder from "../../../middlewares/checkIsFounder";
import isAuthenticated from "../../../middlewares/isAuthenticated";

// Rutas de filtrado para usuarios : contribuciones
router.get(
  "/contribution",
  getFilteredContributionsValidator, // valida query params
  validateRequest, // lanza errores de validación si existen
  getFilteredContributionsController // devuelve contribuciones filtradas
);

// Rutas de filtrado para admin: contribuciones
router.get(
  "/contribution/admin",
  isAuthenticated, // verifica sesión
  checkIsAdmin, // verifica rol admin
  getFilteredAdminContributionsValidator, // valida query params
  validateRequest, // lanza errores de validación si existen
  getFilteredAdminContributionsController // devuelve contribuciones filtradas para admin
);

// Rutas de filtrado para admin: usuarios
router.get(
  "/user/admin",
  isAuthenticated,
  checkIsAdmin,
  getFilteredAdminUsersValidator,
  validateRequest,
  getFilteredAdminUsersController // devuelve usuarios filtrados para admin
);

// Rutas de filtrado para admin: reportes
router.get(
  "/report/admin",
  isAuthenticated,
  checkIsAdmin,
  getFilteredReportsValidator,
  validateRequest,
  getFilteredReportsController // devuelve reportes filtrados para admin
);

// Rutas de filtrado para founder: logs
router.get(
  "/log/founder",
  isAuthenticated,
  checkIsFounder,
  getFilteredLogsValidator,
  validateRequest,
  getFilteredFounderLogsController // devuelve logs filtrados para founder
);

// Rutas de filtrado para founder: ads
router.get(
  "/ad/founder",
  isAuthenticated,
  checkIsFounder,
  getFilteredAdsValidator,
  validateRequest,
  getFilteredFounderAdsController // devuelve ads filtradas para founder
);

export default router;
