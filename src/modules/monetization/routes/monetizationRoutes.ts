import { Router } from "express";

// --- Controllers ---
import updateDonateDataController from "../controllers/updateDonateDataController";

// --- Middlewares ---
import validateRequest from "../../../middlewares/validateRequest";
import isAuthenticated from "../../../middlewares/isAuthenticated";

// --- Validators ---
import updateDonateDataValidator from "../validators/updateDonateDataValidator";

const router = Router();

// Actualiza parcialmente los datos de donación del usuario autenticado.
router.patch("/", isAuthenticated, updateDonateDataValidator, validateRequest, updateDonateDataController);

export default router;
