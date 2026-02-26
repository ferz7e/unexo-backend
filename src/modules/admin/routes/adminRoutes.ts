import { Router } from "express";

// Instancia del router de Express
const router = Router();

// Importamos middlewares
import isAuthenticated from "../../../middlewares/isAuthenticated";
import checkIsFounder from "../../../middlewares/checkIsFounder";

// Importamos controladores
import getAdminsController from "../controllers/getAdminsController";

// Definición de rutas del módulo Admins
router.get("/", isAuthenticated, checkIsFounder, getAdminsController); // Founder: recupera la lista de administradores

export default router;
