import { Router } from "express";

// Instancia del router de Express
const router = Router();

// Importamos validadores
import createReportValidator from "../validators/createReportValidator"; // Valida los datos para crear un reporte
import updateStatusReportValidator from "../validators/updateStatusReportValidator"; // Valida datos para actualizar status de un reporte

// Importamos middlewares
import validateRequest from "../../../middlewares/validateRequest"; // Middleware que valida los datos de la request
import isAuthenticated from "../../../middlewares/isAuthenticated"; // Middleware que verifica autenticación del usuario
import checkIsAdmin from "../../../middlewares/checkIsAdmin"; // Middleware que verifica que el usuario sea admin

// Importamos controladores
import createReportController from "../controllers/createReportController"; // Controller para crear reportes
import updateStatusReportController from "../controllers/updateStatusReportController"; // Controller para actualizar status de reportes

// Definición de rutas de report
router.post("/", isAuthenticated, createReportValidator, validateRequest, createReportController); // user + admin => permite crear un reporte

router.patch(
  "/status/:id",
  isAuthenticated,
  checkIsAdmin,
  updateStatusReportValidator,
  validateRequest,
  updateStatusReportController
); // admin => actualizar status de un reporte

export default router;
