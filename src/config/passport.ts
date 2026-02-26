import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import bcrypt from "bcrypt";
import prisma from "./prisma";

// Configura la estrategia local usando email y contraseña
passport.use(
  new LocalStrategy(
    {
      usernameField: "email",
      passwordField: "password",
    },
    async (email: string, password: string, done) => {
      try {
        // Busca el usuario por email
        const user = await prisma.user.findUnique({ where: { email } });

        // Falla si el usuario no existe
        if (!user) {
          return done(null, false, { message: "ERROR: Usuario no encontrado" });
        }

        // Valida la contraseña contra el hash almacenado
        const isMatch = await bcrypt.compare(password, user.password);

        // Falla si la contraseña es inválida
        if (!isMatch) {
          return done(null, false, { message: "ERROR: Contraseña incorrecta" });
        }

        // Autenticación exitosa
        return done(null, user);
      } catch (error) {
        // Manejo de errores inesperados durante la autenticación
        console.error("ERROR en la autenticación:", error);
        return done(error);
      }
    }
  )
);

// Define qué dato del usuario se persiste en la sesión
passport.serializeUser((user: any, done) => {
  done(null, user.id);
});

// Reconstruye el usuario a partir del id almacenado en sesión
passport.deserializeUser(async (id: number, done) => {
  try {
    const user = await prisma.user.findUnique({ where: { id } });
    done(null, user);
  } catch (error) {
    // Manejo de errores durante la deserialización
    console.error("ERROR al deserializar el usuario:", error);
    done(error, null);
  }
});

export default passport;
