import { Router } from "express";

// Creamos una instancia del enrutador de Express
const router = Router();

// Controllers
import { downloadContributionController } from "../controllers/downloadContributionController";
import { getUserDownloadedContributionsController } from "../controllers/getUserDownloadContributionsController";
import { deleteDownloadContributionController } from "../controllers/deleteDownloadContributionController";

// Middlewares
import validateRequest from "../../../middlewares/validateRequest";
import isAuthenticated from "../../../middlewares/isAuthenticated";

// Validators
import paramIdValidator from "../../../validators/params/paramIdValidator";
import pageValidator from "../../../validators/query/pageValidator";

router.post("/:id", isAuthenticated, paramIdValidator, validateRequest, downloadContributionController); // Ruta para registrar la descarga de una contribución
router.get("/", isAuthenticated, pageValidator(), validateRequest, getUserDownloadedContributionsController); // Ruta para obtener todas las contribuciones descargadas por el usuario
router.delete("/:id", isAuthenticated, paramIdValidator, validateRequest, deleteDownloadContributionController); // Ruta para eliminar una descarga específica

export default router; // Exporta el router de likes/downloads
