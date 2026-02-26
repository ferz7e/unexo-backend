import { Router } from "express";

// Instancia del router de Express
const router = Router();

// Importamos validadores
import paramIdValidator from "../../../validators/params/paramIdValidator";

// Importamos middlewares
import isAuthenticated from "../../../middlewares/isAuthenticated"; // Verifica si el usuario está autenticado
import checkIsFounder from "../../../middlewares/checkIsFounder"; // Verifica si el usuario es founder
import validateRequest from "../../../middlewares/validateRequest";

// Importamos controladores
import { getFounderStatsController } from "../controllers/getFounderStatsController"; // Controller para stats de founder
import { getUserStatsController } from "../controllers/getUserStatsController"; // Controller para stats de usuario

// Definición de rutas
router.get("/", isAuthenticated, checkIsFounder, getFounderStatsController); // Founder => recupera los stats generales de Unexo
router.get("/user/:id", isAuthenticated, paramIdValidator, validateRequest, getUserStatsController); // User => recupera los stats de un usuario específico

export default router;
