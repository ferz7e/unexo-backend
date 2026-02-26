import { Request, Response } from "express";
import getFiltersDataService from "../services/getFiltersDataService";
import { GetStaticDataResponseDTO } from "../dtos/dataDtos";

export default async function getStaticDataController(req: Request, res: Response) {
  try {
    const filterData: GetStaticDataResponseDTO = await getFiltersDataService(); // Obtener datos estáticos para filtros

    return res.status(200).json({
      success: true, // Indica que la operación fue exitosa
      data: filterData, // Datos devueltos
    });
  } catch (error: any) {
    console.error("Error interno en el servidor", error); // Log del error en consola
    return res.status(500).json({
      success: false, // Indica que hubo un error
      message: "Error interno del servidor", // Mensaje para el cliente
    });
  }
}
