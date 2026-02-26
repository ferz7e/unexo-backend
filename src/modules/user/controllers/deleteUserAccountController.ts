import { Request, Response } from "express";
import { User } from "../../../types/User";
import deleteUserAccountService from "../services/deleteUserAccountService";

export default async function deleteUserAccountController(req: Request, res: Response): Promise<Response> {
  // Obtiene el id del usuario autenticado desde la sesión
  const userId: number = (req.user as User).id;

  try {
    // Ejecuta el servicio que elimina la cuenta del usuario
    await deleteUserAccountService(userId);

    // Respuesta exitosa si la cuenta fue eliminada correctamente
    return res.status(200).json({
      success: true,
      message: "Cuenta eliminada correctamente",
    });
  } catch (error: any) {
    // Extrae el código de error definido por el servicio
    const code = error?.code;

    // Manejo de errores según el código recibido
    switch (code) {
      case "USER_NOT_FOUND":
        return res.status(404).json({ success: false, message: "Usuario no encontrado" });

      case "DELETE_USER_FAILED":
        return res.status(400).json({ success: false, message: "No se pudo eliminar el usuario" });

      case "EMAIL_SERVICE_FAILED":
        return res.status(500).json({ success: false, message: "No se pudo enviar el email" });

      default:
        return res.status(500).json({ success: false, message: "Error interno del servidor" });
    }
  }
}
