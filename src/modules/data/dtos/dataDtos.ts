// DTO de salida para la recuperación de datos estáticos
export type GetStaticDataResponseDTO = {
  types: { id: number; name: string }[]; // Tipos de contribuciones disponibles
  faculties: { id: number; name: string }[]; // Facultades disponibles
  degrees: { id: number; name: string; facultyId: number }[]; // Carreras, vinculadas a facultades
  years: { id: number; name: string; degreeId: number }[]; // Años académicos, vinculados a carreras
  subjects: { id: number; name: string; yearId: number }[]; // Materias, vinculadas a años académicos
};
