import { Request, Response, NextFunction } from "express";

function isAuthenticated(req: Request, res: Response, next: NextFunction) {
  // Verifica si la sesión contiene un usuario autenticado
  if (req.isAuthenticated()) {
    return next();
  }

  // Falla si el usuario no está autenticado
  res.status(401).json({ message: "Cliente no autorizado" });
}

export default isAuthenticated;
