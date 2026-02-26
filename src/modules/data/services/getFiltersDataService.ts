import { getStaticData } from "../repositories/dataRepository";
import { GetStaticDataResponseDTO } from "../dtos/dataDtos";

export default async function getFiltersDataService(): Promise<GetStaticDataResponseDTO> {
  const [types, faculties, degrees, years, subjects] = await getStaticData(); // Recupera datos estáticos desde el repositorio

  // Mapear y garantizar arrays aunque estén vacíos
  return {
    types: types || [], // Tipos de contribución
    faculties: faculties || [], // Facultades
    degrees: degrees || [], // Carreras
    years: years || [], // Años académicos
    subjects: subjects || [], // Materias
  };
}
