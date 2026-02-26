import { Router } from "express";

// Instancia del router de Express
const router = Router();

// Importamos validadores
import paramIdValidator from "../../../validators/params/paramIdValidator";

// Importamos middlewares
import isAuthenticated from "../../../middlewares/isAuthenticated";

// Importamos controladores
import getNotificationController from "../controllers/getNotificationsController";
import updateVisibilityNotificationController from "../controllers/updateVisibilityNotificationController";

// Definición de rutas para notificaciones

// Recupera todas las notificaciones del usuario autenticado
router.get("/", isAuthenticated, getNotificationController);

// Actualiza la visibilidad de una notificación específica (marca como leída)
router.patch(
  "/visibility/:id",
  isAuthenticated, // verifica que el usuario esté autenticado
  paramIdValidator, // valida que el parámetro :id sea un número válido
  updateVisibilityNotificationController // ejecuta la actualización de visibilidad
);

export default router;
