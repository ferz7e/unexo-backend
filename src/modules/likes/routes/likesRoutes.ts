import { Router } from "express";

// Creamos una instancia del enrutador de Express
const router = Router();

// controllers
import getLikeStatusController from "../controllers/getLikeStatusController";
import toggleLikeController from "../controllers/toggleLikeController";

// middlewares
import validateRequest from "../../../middlewares/validateRequest";
import isAuthenticated from "../../../middlewares/isAuthenticated";

// validators
import paramIdValidator from "../../../validators/params/paramIdValidator";

// Endpoint para verificar si el usuario ha dado like a la contribución
router.get("/:id", isAuthenticated, paramIdValidator, validateRequest, getLikeStatusController);

// Endpoint para agregar o quitar un like del usuario en la contribución
router.post("/toggle/:id", isAuthenticated, paramIdValidator, validateRequest, toggleLikeController);

export default router;
