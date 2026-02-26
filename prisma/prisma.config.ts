import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  // @ts-ignore seed soportado por Prisma CLI, aún no tipado
  seed: "tsx prisma/seed/seed.ts",
});
