import { Router } from "express";

// crea una nueva instancia del router de Express
const router = Router();

// controllers
import updateUserNameController from "../controllers/updateUserNameController";
import deleteUserAccountController from "../controllers/deleteUserAccountController";
import deleteUserByAdminController from "../controllers/deleteUserByAdminController";
import addUserStrikeController from "../controllers/addUserStrikeController";
import removeUserStrikeController from "../controllers/removeUserStrikeController";
import updateNexopointsController from "../controllers/updateNexopointsController";
import toggleBannedEmailController from "../controllers/toggleBannedEmailController";
import addAdminRoleController from "../controllers/addAdminRoleController";
import removeAdminRoleController from "../controllers/removeAdminRoleController";

// middlewares
import validateRequest from "../../../middlewares/validateRequest";
import isAuthenticated from "../../../middlewares/isAuthenticated";
import checkIsAdmin from "../../../middlewares/checkIsAdmin";
import checkIsFounder from "../../../middlewares/checkIsFounder";

// validators
import updateUserNameValidator from "../validators/updateUserNameValidator";
import paramIdValidator from "../../../validators/params/paramIdValidator";
import updateNexopointsValidator from "../validators/updateNexopointsValidator";
import adminRoleValidator from "../validators/adminRoleValidator";
import toggleBannedEmailValidator from "../validators/toggleBannedEmailValidator";

// endpoint para que un usuario autenticado actualice su nombre
router.patch("/name", isAuthenticated, updateUserNameValidator, validateRequest, updateUserNameController);

// endpoint para que un usuario autenticado elimine su propia cuenta
router.delete("/", isAuthenticated, deleteUserAccountController);

// endpoint para que un administrador elimine un usuario por id
router.delete(
  "/admin/:id",
  isAuthenticated,
  checkIsAdmin,
  paramIdValidator,
  validateRequest,
  deleteUserByAdminController
);

// endpoint para que un administrador agregue un strike a un usuario
router.post("/strikes/:id", isAuthenticated, checkIsAdmin, paramIdValidator, validateRequest, addUserStrikeController);

// endpoint para que un administrador quite un strike a un usuario
router.delete(
  "/strikes/:id",
  isAuthenticated,
  checkIsAdmin,
  paramIdValidator,
  validateRequest,
  removeUserStrikeController
);

// endpoint para que un administrador actualice los nexopoints de un usuario
router.patch(
  "/nexopoints/:id",
  isAuthenticated,
  checkIsAdmin,
  updateNexopointsValidator,
  validateRequest,
  updateNexopointsController
);

// endpoint para que un administrador agregue o quite un email de la lista de baneados
router.patch(
  "/banned/toggle",
  isAuthenticated,
  checkIsAdmin,
  toggleBannedEmailValidator,
  validateRequest,
  toggleBannedEmailController
);

// endpoint para que un founder asigne el rol de administrador a un usuario
router.patch(
  "/role/admin",
  isAuthenticated,
  checkIsFounder,
  adminRoleValidator,
  validateRequest,
  addAdminRoleController
);

// endpoint para que un founder quite el rol de administrador y asigne rol de usuario
router.patch(
  "/role/user",
  isAuthenticated,
  checkIsFounder,
  adminRoleValidator,
  validateRequest,
  removeAdminRoleController
);
// exporta el router para ser usado en el módulo principal de rutas
export default router;
