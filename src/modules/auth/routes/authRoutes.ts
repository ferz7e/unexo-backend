import { Router } from "express";

// Instancia del router de Express
const router = Router();

// Importamos validadores
import registerValidator from "../validators/registerValidator";
import registerVerifyValidator from "../validators/registerVerifyValidator";
import loginValidator from "../validators/loginValidator";
import updatePasswordValidator from "../validators/updatePasswordValidator";
import forgotPasswordValidator from "../validators/forgotPasswordValidator";
import resetPasswordValidator from "../validators/resetPasswordValidator";

// Importamos middlewares
import validateRequest from "../../../middlewares/validateRequest";
import isAuthenticated from "../../../middlewares/isAuthenticated";
import { isVerified } from "../../../modules/auth/middlewares/isVerified";

// Importamos controladores
import { registerController } from "../controllers/registerController";
import { registerVerifyController } from "../controllers/registerVerifyController";
import loginController from "../controllers/loginController";
import logoutController from "../controllers/logoutController";
import updatePasswordController from "../controllers/updatePasswordController";
import { forgotPasswordController } from "../controllers/forgotPasswordController";
import { resetPasswordController } from "../controllers/resetPasswordController";
import getSessionDataController from "../controllers/getSessionDataController";
import paramIdValidator from "../../../validators/params/paramIdValidator";
import sendVerifyMailController from "../controllers/sendVerifyMailController";

// Definición de rutas de autenticación
router.post("/register", registerValidator, validateRequest, registerController); // registro de usuario
router.post("/register/sendVerifyMail/:id", paramIdValidator, validateRequest, sendVerifyMailController); // reenvía mail de verificación
router.post("/register/verify/:id", registerVerifyValidator, validateRequest, registerVerifyController); // verifica la cuenta
router.post("/login", loginValidator, validateRequest, isVerified, loginController); // inicio de sesión
router.get("/logout", isAuthenticated, logoutController); // cierre de sesión
router.patch("/password", isAuthenticated, updatePasswordValidator, validateRequest, updatePasswordController); // cambio de contraseña
router.post("/password/forgot", forgotPasswordValidator, validateRequest, forgotPasswordController); // solicita recuperación de contraseña
router.post("/password/reset", resetPasswordValidator, validateRequest, resetPasswordController); // restablece la contraseña

// Recupera los datos de la sesión actual del usuario
router.get("/sessionData", isAuthenticated, getSessionDataController);

export default router;
