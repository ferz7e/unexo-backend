import { Router } from "express";

// Instancia del router de Express
const router = Router();

// Importamos controladores
import getStaticDataController from "../controllers/getStaticDataController";

// Definición de rutas
router.get("/", getStaticDataController); // Obtiene los datos estáticos disponibles en la base de datos

export default router; // Exporta el router del módulo de datos
