import { Request, Response, NextFunction } from "express";
import findUserByEmail from "../../../repository/findUserByEmail";
import { LoginDTO } from "../dtos/authDtos";

/**
 * Middleware isVerified
 *
 * Se ejecuta antes del login para verificar si la cuenta del usuario
 * asociada al email ingresado ya fue verificada.
 *
 * Flujo general:
 * 1. Extrae el email del body de la request.
 * 2. Busca el usuario en la base de datos por email.
 * 3. Si no existe, corta la ejecución y responde 404.
 * 4. Si existe pero no está verificado, corta la ejecución y responde 450.
 * 5. Si está verificado, permite continuar al siguiente middleware/controlador.
 */
export const isVerified = async (req: Request, res: Response, next: NextFunction) => {
  // Extraemos el email desde el body tipado con el DTO de login
  const { email } = req.body as LoginDTO;

  try {
    // Buscamos el usuario en la base de datos a partir del email
    const user = await findUserByEmail(email);

    // Si no se encuentra el usuario, se responde con error 404
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Usuario no encontrado.",
      });
    }

    // Guardamos el id del usuario para reutilizarlo en la respuesta si es necesario
    const userId = user.id;

    // Si el usuario existe pero no está verificado,
    // se corta el flujo y se devuelve un status custom (450)
    if (!user.isVerified) {
      return res.status(450).json({
        success: false,
        message: "Cuenta no verificada. Por favor, verifica tu cuenta para continuar.",
        // Se devuelve el id del usuario para permitir reenviar el email de verificación
        data: userId,
      });
    }

    // Si el usuario existe y está verificado, se continúa con el flujo normal
    return next();
  } catch (error) {
    // Manejo de errores inesperados durante la consulta o ejecución del middleware
    console.error("Error al verificar el estado de verificación del usuario:", error);
    return res.status(500).json({
      success: false,
      message: "Error interno en el servidor",
    });
  }
};
