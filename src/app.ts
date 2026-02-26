import express from "express";
import cors from "cors";
import session from "express-session";
import passport from "passport";
import {
  authModule,
  contributionsModule,
  filterModule,
  userModule,
  likesModule,
  savedContributionsModules,
  downloadContributionModule,
  adminModule,
  statsModule,
  notificationsModule,
  reportModule,
  dataModule,
  adModule,
  monetizationModule,
} from "./modules";

// jobs
import { initJobs } from "./jobs";

// Instancia de la aplicación Express
const app = express();

// Configuración de orígenes permitidos para CORS
const allowedOrigins = [process.env.CORS_ORIGIN_ONE, process.env.CORS_ORIGIN_TWO]
  .filter((o): o is string => !!o) // <-- Type guard explícito
  .map((o) => o.trim().toLowerCase());

// Configuración de CORS
app.use(
  cors({
    origin: (origin, callback) => {
      // Peticiones sin origin (Postman, CURL) se permiten
      if (!origin) return callback(null, true);

      const normalizedOrigin = origin.toLowerCase();

      // Permite cualquier localhost (dev)
      if (normalizedOrigin.includes("localhost") || normalizedOrigin.includes("127.0.0.1")) {
        return callback(null, true);
      }

      // Producción: orígenes listados en env
      const allowedOrigins = [process.env.CORS_ORIGIN_ONE, process.env.CORS_ORIGIN_TWO]
        .filter((o): o is string => !!o)
        .map((o) => o.trim().toLowerCase());

      if (allowedOrigins.includes(normalizedOrigin)) {
        return callback(null, true);
      }

      console.error(`CORS blocked origin: ${origin}`);
      return callback(new Error(`Origin ${origin} not allowed by CORS`));
    },
    credentials: true, // permite cookies / sesión
  }),
);

// Ruta principal para verificar que la API esté corriendo
app.get("/", (_req, res) => {
  const environment: string | undefined = process.env.NODE_ENV;
  res.send(`API Unexo is running successfully! (${environment})`);
});

// Middlewares para parsear JSON y URL encoded
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//jobs
initJobs();

// Confía en el proxy (Render / HTTPS)
app.set("trust proxy", 1);

// Configuración de sesión de Express
app.use(
  session({
    secret: process.env.SESSION_SECRET || "default_secret", // Secret usado para firmar la cookie de sesión
    resave: false, // No re-guardar la sesión si no hubo cambios
    saveUninitialized: false, // No crear sesiones vacías (sin usuario autenticado)
    cookie: {
      secure: process.env.NODE_ENV === "production", // En producción la cookie debe viajar solo por HTTPS
      httpOnly: true, // Impide el acceso a la cookie desde JavaScript del cliente
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax", // En local "lax" es suficiente y compatible con localhost,En producción se necesita "none" para permitir cookies cross-site
      // Duración de la sesión: 3 horas
      maxAge: 3 * 60 * 60 * 1000,
      // En local, setear domain rompe la cookie (localhost no coincide),El domain SOLO se setea en producción
      ...(process.env.NODE_ENV === "production" && {
        domain: ".unexoapp.com",
      }),
    },
  }),
);

// Inicializa Passport para autenticación
app.use(passport.initialize());
app.use(passport.session());

// Registro de rutas por módulo
app.use("/api/auth", authModule.routes);
app.use("/api/contributions", contributionsModule.routes);
app.use("/api/filter", filterModule.routes);
app.use("/api/user", userModule.routes);
app.use("/api/likes", likesModule.routes);
app.use("/api/savedContributions", savedContributionsModules.routes);
app.use("/api/downloadContribution", downloadContributionModule.routes);
app.use("/api/admin", adminModule.routes);
app.use("/api/stats", statsModule.routes);
app.use("/api/notifications", notificationsModule.routes);
app.use("/api/report", reportModule.routes);
app.use("/api/data", dataModule.routes);
app.use("/api/ads", adModule.routes);
app.use("/api/monetization", monetizationModule.routes);

export default app;
