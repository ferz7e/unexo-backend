import { Request, Response, NextFunction } from "express";
import { validationResult } from "express-validator";

// Centraliza la verificación de errores de express-validator
export default function validateRequest(req: Request, res: Response, next: NextFunction) {
  // Recolecta los errores generados por las validaciones previas
  const errors = validationResult(req);

  // Falla si existen errores de validación
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Error en la validación de los campos de la solicitud",
      errors: errors.array(),
    });
  }

  // Continúa el flujo si la validación fue exitosa
  next();
}
