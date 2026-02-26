import prisma from "../../../config/prisma";

// Recupera los datos estáticos necesarios para el filtro en cascada
export async function getStaticData() {
  return await Promise.all([
    prisma.contributionType.findMany({ select: { id: true, name: true }, orderBy: { name: "asc" } }), // Tipos de contribución ordenados alfabéticamente
    prisma.faculty.findMany({ select: { id: true, name: true }, orderBy: { name: "asc" } }), // Facultades ordenadas alfabéticamente
    prisma.degree.findMany({ select: { id: true, name: true, facultyId: true }, orderBy: { name: "asc" } }), // Carreras con su facultad asociada
    prisma.academicYear.findMany({ select: { id: true, name: true, degreeId: true }, orderBy: { name: "asc" } }), // Años académicos con su carrera asociada
    prisma.subject.findMany({ select: { id: true, name: true, yearId: true }, orderBy: { name: "asc" } }), // Materias con su año académico asociado
  ]);
}
