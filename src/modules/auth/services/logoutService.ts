import { Request } from "express";

export default async function logoutService(req: Request): Promise<void> {
  // Envuelve el cierre de sesión de Passport y destrucción de sesión en una promesa
  return new Promise((resolve, reject) => {
    // Cierra la autenticación del usuario
    req.logout((err) => {
      if (err) {
        return reject({ code: "LOGOUT_FAIL" });
      }

      // Destruye la sesión asociada
      req.session.destroy((destroyErr) => {
        if (destroyErr) {
          return reject({ code: "LOGOUT_FAIL" });
        }
        resolve();
      });
    });
  });
}
