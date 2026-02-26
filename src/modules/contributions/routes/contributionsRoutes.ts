import { Router } from "express";

// Instancia del router de Express
const router = Router();

// Importamos validaciones
import createContributionValidator from "../validators/createContributionValidator";
import updateContributionValidator from "../validators/updateContributionValidator";
import paramIdValidator from "../../../validators/params/paramIdValidator";
import updateStatusContributionValidator from "../validators/updateStatusContributionValidator";
import pageValidator from "../../../validators/query/pageValidator";

// Importamos middlewares
import isAuthenticated from "../../../middlewares/isAuthenticated";
import validateRequest from "../../../middlewares/validateRequest";
import checkIsAdmin from "../../../middlewares/checkIsAdmin";

// Importamos controladores
import createContributionController from "../controllers/createContributionController";
import updateContributionController from "../controllers/updateContributionController";
import deleteContributionController from "../controllers/deleteContributionController";
import getContributionByIdController from "../controllers/getContributionByIdController";
import getContributionsController from "../controllers/getContributionsController";
import updateStatusContributionController from "../controllers/updateStatusContributionController";

// Rutas de contribuciones

router.post("/", isAuthenticated, createContributionValidator, validateRequest, createContributionController); // Crear una contribución (usuario autenticado)

router.patch("/:id", isAuthenticated, updateContributionValidator, validateRequest, updateContributionController); // Actualizar una contribución existente (usuario autenticado)

router.get("/:id", paramIdValidator, validateRequest, getContributionByIdController); // Recuperar los datos de una contribución por su ID (cualquier usuario)

router.get("/", isAuthenticated, pageValidator(), validateRequest, getContributionsController); // Recuperar todas las contribuciones del usuario autenticado

router.delete("/:id", isAuthenticated, paramIdValidator, validateRequest, deleteContributionController); // Eliminar una contribución (usuario o admin autenticado)

router.patch(
  "/status/:id",
  isAuthenticated,
  checkIsAdmin,
  updateStatusContributionValidator,
  validateRequest,
  updateStatusContributionController
); // Actualizar el estado de una contribución (solo admin)

export default router;
