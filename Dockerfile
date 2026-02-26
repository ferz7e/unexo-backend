# Dockerfile

# 1. Imagen base
FROM node:20-alpine

# 2. Directorio de trabajo dentro del contenedor
WORKDIR /app

# 3. Copiar package.json y package-lock.json primero (para cache de dependencias)
COPY package*.json ./

# 3b. Copiar también la carpeta prisma para que prisma generate funcione en postinstall
COPY prisma ./prisma

# 4. Instalar dependencias
RUN npm install

# 5. Copiar todo el código al contenedor
COPY . .

# 6. Generar Prisma Client (opcional si ya se genera en postinstall)
RUN npx prisma generate

# 7. Exponer el puerto que usa la app
EXPOSE 5001

# 8. Comando por defecto para levantar la app
CMD ["npx", "tsx", "src/server.ts"]
