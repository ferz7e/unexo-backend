import { Request } from "express";
import passport from "../../../config/passport";
import { User } from "../../../types/User";

export default async function loginService(req: Request): Promise<User> {
  // Envuelve la autenticación de Passport en una promesa para poder usar async/await
  return new Promise((resolve, reject) => {
    // Ejecuta la estrategia local configurada en Passport
    passport.authenticate("local", (error: Error | null, user: User | false) => {
      // Error interno durante el proceso de autenticación
      if (error) return reject({ code: "LOGIN_FAIL" });

      // Credenciales inválidas o usuario inexistente
      if (!user) return reject({ code: "INVALID_CREDENTIALS" });

      // Serializa al usuario autenticado dentro de la sesión
      req.login(user, (err: Error | null) => {
        if (err) return reject({ code: "LOGIN_FAIL" });

        // Autenticación exitosa
        return resolve(user);
      });
    })(req);
  });
}
