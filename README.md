# Unexo | Backend

API de **Unexo**, una red social para que los estudiantes de la Universidad Nacional de San Juan (UNSJ) compartan y encuentren material de estudio.

**[Ver la demo](https://unexo.demo-preview.online)** (frontend con datos simulados, no usa esta API)

> Proyecto propio, publicado en enero de 2026. Ya no está en producción: el código queda como muestra de trabajo.

## El problema

El material de estudio circulaba en grupos cerrados y carpetas sueltas. Quien no conocía a alguien de su carrera, no lo encontraba. La falta de información y de herramientas es uno de los motivos por los que se abandona una carrera.

Unexo reunió ese material en un solo lugar, ordenado por facultad, carrera, año y materia.

## Resultados

- **80 usuarios** en la primera semana.
- **4 clientes** compraron anuncios dentro de la plataforma.

## Qué hace

- **Cuentas:** registro con verificación por email, inicio de sesión y recuperación de contraseña.
- **Aportes:** los estudiantes publican enlaces a su material. Antes de aceptarlos, la API comprueba que el enlace de Google Drive exista.
- **NexoPoints:** subir material suma puntos y descargarlo los consume, para incentivar que la gente comparta.
- **Moderación:** reportes, sanciones, bloqueo de emails y registro de las acciones de los administradores.
- **Anuncios:** espacios por página, contratos con vencimiento, conteo de clics y avisos por email al anunciante.
- **Roles:** usuario, administrador y fundador, cada uno con sus permisos.
- **Donaciones:** cada autor puede mostrar su alias o su Cafecito.

## Tecnologías

Node.js, TypeScript, Express, PostgreSQL, Prisma, Passport, express-validator, node-cron, Brevo y Docker.

## Arquitectura

El código está dividido en módulos por tema (`auth`, `contributions`, `ad`, `report`, `user`…) y cada uno sigue las mismas capas:

```text
Ruta → Validación → Controlador → Servicio → Repositorio → PostgreSQL
```

- **Controlador:** recibe el pedido y arma la respuesta.
- **Servicio:** contiene las reglas del negocio.
- **Repositorio:** es el que consulta la base de datos.

Dos decisiones que vale la pena mirar:

- **Transacciones** en las operaciones que tocan varias tablas. Por ejemplo, al descargar un aporte se registra la descarga y se mueven los puntos de los dos usuarios, o no se hace nada. Está en [`downloadContributionService.ts`](src/modules/downloadContribution/services/downloadContributionService.ts).
- **Tareas programadas** que vencen contratos de anuncios, avisan al anunciante y limpian datos viejos. Están en [`src/jobs`](src/jobs).

```text
prisma/          Esquema, migraciones y datos iniciales
src/
├── config/      Prisma, Passport, email y puntos
├── jobs/        Tareas programadas
├── middlewares/ Sesión, roles y validación
├── modules/     Un módulo por tema
├── repository/  Consultas compartidas
├── services/    Servicios compartidos
└── validators/  Validaciones reutilizables
```

## Cómo correrlo

Necesitás Node.js 20 y una base de datos PostgreSQL.

1. Instalá las dependencias:

   ```bash
   npm install
   ```

2. Creá un archivo `.env` en la raíz:

   ```env
   DATABASE_URL=postgresql://usuario:clave@localhost:5432/unexo
   DIRECT_URL=postgresql://usuario:clave@localhost:5432/unexo
   SESSION_SECRET=una-clave-larga-y-aleatoria
   FOUNDER_EMAIL=email-del-usuario-fundador
   FOUNDER_PASSWORD=clave-del-usuario-fundador
   FRONTEND_URL=http://localhost:5173
   CORS_ORIGIN_ONE=http://localhost:5173
   BREVO_API_KEY=tu-clave-de-brevo
   EMAIL_SENDER=tu-email
   EMAIL_SENDER_NAME=Unexo
   ```

3. Creá las tablas, cargá los datos iniciales y levantá la API:

   ```bash
   npx prisma migrate deploy
   npm run seed
   npm run dev
   ```

La API queda en `http://localhost:5001`.

## Autor

**Fernando Zárate**, desarrollador Full Stack. Hice el producto completo: idea, diseño, frontend, backend y despliegue.

[LinkedIn](https://www.linkedin.com/in/ferz7e/) | [GitHub](https://github.com/ferz7e)

## Licencia

El código se puede leer, pero no está permitido usarlo ni redistribuirlo sin autorización. Ver [LICENSE.md](LICENSE.md).
