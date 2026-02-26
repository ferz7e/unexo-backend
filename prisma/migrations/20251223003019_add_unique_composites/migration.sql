/*
  Warnings:

  - A unique constraint covering the columns `[name,degreeId]` on the table `AcademicYear` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[name,facultyId]` on the table `Degree` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[name,yearId]` on the table `Subject` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "AcademicYear_name_degreeId_key" ON "AcademicYear"("name", "degreeId");

-- CreateIndex
CREATE UNIQUE INDEX "Degree_name_facultyId_key" ON "Degree"("name", "facultyId");

-- CreateIndex
CREATE UNIQUE INDEX "Subject_name_yearId_key" ON "Subject"("name", "yearId");
