import { Router } from "express";

// Creamos una instancia del enrutador de Express
const router = Router();

// Controllers
import { getUserSavedContributionsController } from "../controllers/getUserSavedContributionsController";
import { getSavedContributionStatusController } from "../controllers/getSavedContributionStatusController";
import { savedContributionToggleController } from "../controllers/savedContributionToggleController";
import { deleteSavedContributionController } from "../controllers/deleteSavedContributionController";

// Middlewares
import validateRequest from "../../../middlewares/validateRequest";
import isAuthenticated from "../../../middlewares/isAuthenticated";

// Validators
import paramIdValidator from "../../../validators/params/paramIdValidator";
import pageValidator from "../../../validators/query/pageValidator";

// Ruta para obtener todas las contribuciones guardadas por el usuario
router.get("/", isAuthenticated, pageValidator(), validateRequest, getUserSavedContributionsController);

// Ruta para obtener el estado de guardado de una contribución específica
router.get("/:id", isAuthenticated, paramIdValidator, validateRequest, getSavedContributionStatusController);

// Ruta para marcar o desmarcar una contribución como guardada
router.post("/toggle/:id", isAuthenticated, paramIdValidator, validateRequest, savedContributionToggleController);

// Ruta para eliminar una contribución guardada
router.delete("/:id", isAuthenticated, paramIdValidator, validateRequest, deleteSavedContributionController);

export default router;
