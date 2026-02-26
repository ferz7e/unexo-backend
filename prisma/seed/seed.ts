import prisma from "../../src/config/prisma";
import bcrypt from "bcrypt";
import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import { fileURLToPath } from "url";

dotenv.config();

// ------------------------------ Fix __dirname (ESM) ------------------------------
// En proyectos con "type": "module", __dirname no existe por defecto.
// Se define manualmente usando import.meta.url
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ------------------------------ Seed Report Reasons ------------------------------
// Inserta los motivos de reporte de manera estática (IDs fijos, acoplados al front)
async function seedReportReasons() {
  await prisma.reportReason.createMany({
    data: [
      { id: 1, name: "inappropriateContent" },
      { id: 2, name: "dangerousLinkOrFile" },
      { id: 3, name: "maliciousContribution" },
      { id: 4, name: "abusiveOrIllegalBehavior" },
    ],
    skipDuplicates: true,
  });

  console.log("✔ ReportReason seeded");
}

// ------------------------------ Seed Notification Types ------------------------------
// Inserta tipos de notificación (IDs fijos, acoplados al front)
async function seedNotificationTypes() {
  await prisma.notificationType.createMany({
    data: [
      { id: 1, name: "registerSuccess" },
      { id: 2, name: "updateContributionState" },
      { id: 3, name: "deleteContribution" },
      { id: 4, name: "addUserStrike" },
      { id: 5, name: "removeUserStrike" },
      { id: 6, name: "other" },
    ],
    skipDuplicates: true,
  });

  console.log("✔ NotificationType seeded");
}

// ------------------------------ Seed Ads ------------------------------
// Inserta anuncios para distintas páginas y slots
async function seedAds() {
  await prisma.ad.createMany({
    data: [
      // Login sidebar
      { page: "login", slot: "sidebar", order: 1, imageDesktop: "", imageMobile: "", targetUrl: "", isActive: true },
      { page: "login", slot: "sidebar", order: 2, imageDesktop: "", imageMobile: "", targetUrl: "", isActive: true },

      // Register sidebar
      { page: "register", slot: "sidebar", order: 1, imageDesktop: "", imageMobile: "", targetUrl: "", isActive: true },
      { page: "register", slot: "sidebar", order: 2, imageDesktop: "", imageMobile: "", targetUrl: "", isActive: true },

      // Landing
      { page: "landing", slot: "banner", order: 1, imageDesktop: "", imageMobile: "", targetUrl: "", isActive: true },
      { page: "landing", slot: "banner", order: 2, imageDesktop: "", imageMobile: "", targetUrl: "", isActive: true },
      { page: "landing", slot: "banner", order: 3, imageDesktop: "", imageMobile: "", targetUrl: "", isActive: true },
      { page: "landing", slot: "banner", order: 4, imageDesktop: "", imageMobile: "", targetUrl: "", isActive: true },
      { page: "landing", slot: "sidebar", order: 5, imageDesktop: "", imageMobile: "", targetUrl: "", isActive: true },
      { page: "landing", slot: "sidebar", order: 6, imageDesktop: "", imageMobile: "", targetUrl: "", isActive: true },

      // Dashboard
      { page: "dashboard", slot: "banner", order: 1, imageDesktop: "", imageMobile: "", targetUrl: "", isActive: true },
      { page: "dashboard", slot: "banner", order: 2, imageDesktop: "", imageMobile: "", targetUrl: "", isActive: true },
      { page: "dashboard", slot: "banner", order: 3, imageDesktop: "", imageMobile: "", targetUrl: "", isActive: true },
      { page: "dashboard", slot: "banner", order: 4, imageDesktop: "", imageMobile: "", targetUrl: "", isActive: true },

      // Account
      { page: "account", slot: "sidebar", order: 1, imageDesktop: "", imageMobile: "", targetUrl: "", isActive: true },
      { page: "account", slot: "sidebar", order: 2, imageDesktop: "", imageMobile: "", targetUrl: "", isActive: true },

      // Search
      { page: "search", slot: "sidebar", order: 1, imageDesktop: "", imageMobile: "", targetUrl: "", isActive: true },
      { page: "search", slot: "sidebar", order: 2, imageDesktop: "", imageMobile: "", targetUrl: "", isActive: true },

      // Contribution
      {
        page: "contribution",
        slot: "sidebar",
        order: 1,
        imageDesktop: "",
        imageMobile: "",
        targetUrl: "",
        isActive: true,
      },
      {
        page: "contribution",
        slot: "sidebar",
        order: 2,
        imageDesktop: "",
        imageMobile: "",
        targetUrl: "",
        isActive: true,
      },
    ],
    skipDuplicates: true,
  });

  console.log("✔ Ads seeded");
}

// ------------------------------ Seed Founder User ------------------------------
// Inserta el usuario fundador
async function seedFounderUser() {
  const founderEmail = process.env.FOUNDER_EMAIL ?? "founder@unexo.demo";
  const hashedPassword = await bcrypt.hash(process.env.FOUNDER_PASSWORD!, 12);

  await prisma.user.upsert({
    where: { email: founderEmail },
    update: {},
    create: {
      name: "Unexo",
      email: founderEmail,
      password: hashedPassword,
      role: "founder",
      isVerified: true,
      points: 0,
      strikes: 0,
    },
  });

  console.log("✔ Founder user seeded");
}

// ------------------------------ Seed Contribution Types ------------------------------
async function seedContributionTypes() {
  await prisma.contributionType.createMany({
    data: [
      { name: "guia" },
      { name: "examenParcial" },
      { name: "examenFinal" },
      { name: "examenIntegrador" },
      { name: "resumen" },
      { name: "tesis" },
      { name: "apunte" },
      { name: "trabajoPractico" },
      { name: "presentacion" },
      { name: "esquema" },
      { name: "proyecto" },
      { name: "otro" },
    ],
    skipDuplicates: true,
  });

  console.log("✔ ContributionType seeded");
}

// ------------------------------ Seed Faculties / Degrees / AcademicYears / Subjects ------------------------------
// Inserta toda la estructura académica desde JSON
async function seedFacultiesFromJson() {
  const filePath = path.join(__dirname, "./seed-data/DATA.json");
  const fileContent = fs.readFileSync(filePath, "utf-8");
  const data = JSON.parse(fileContent);

  if (!data.faculties || !Array.isArray(data.faculties)) {
    throw new Error("El JSON no tiene la estructura esperada: { faculties: [...] }");
  }

  for (const faculty of data.faculties) {
    const facultyRecord = await prisma.faculty.upsert({
      where: { name: faculty.name },
      update: {},
      create: { name: faculty.name },
    });

    for (const degree of faculty.degrees) {
      const degreeRecord = await prisma.degree.upsert({
        where: {
          name_facultyId: {
            name: degree.name,
            facultyId: facultyRecord.id,
          },
        },
        update: {},
        create: {
          name: degree.name,
          facultyId: facultyRecord.id,
        },
      });

      for (const year of degree.academicYears) {
        const yearRecord = await prisma.academicYear.upsert({
          where: {
            name_degreeId: {
              name: year.name,
              degreeId: degreeRecord.id,
            },
          },
          update: {},
          create: {
            name: year.name,
            degreeId: degreeRecord.id,
          },
        });

        for (const subject of year.subjects) {
          await prisma.subject.upsert({
            where: {
              name_yearId: {
                name: subject.name,
                yearId: yearRecord.id,
              },
            },
            update: {},
            create: {
              name: subject.name,
              yearId: yearRecord.id,
            },
          });
        }
      }
    }
  }

  console.log("✔ Faculties, Degrees, AcademicYears and Subjects seeded");
}

// ------------------------------ Main ------------------------------
async function main() {
  await seedReportReasons();
  await seedNotificationTypes();
  await seedAds();
  await seedFounderUser();
  await seedContributionTypes();
  await seedFacultiesFromJson();
}

// Ejecuta el seed
main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
