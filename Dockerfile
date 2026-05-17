# 1. Imagen base
FROM node:18-alpine

# 2. Carpeta de trabajo dentro de Docker
WORKDIR /usr/src/app

# 3. Copiar las listas de dependencias
COPY package.json ./
COPY package-lock.json* ./

# 4. Instalar solo las dependencias de producción
RUN npm install --omit=dev

# 5. Copiar todo el resto del código
COPY . .

# 6. Puerto de la app
EXPOSE 8080

# 7. Comando de arranque
CMD ["npm", "start"]