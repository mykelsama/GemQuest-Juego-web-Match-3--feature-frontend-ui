# --- Etapa base: dependencias del sistema que Prisma necesita en runtime ---
FROM node:20-slim AS base
RUN apt-get update -y && apt-get install -y --no-install-recommends openssl \
    && rm -rf /var/lib/apt/lists/*
WORKDIR /app

# --- Etapa deps: instala todas las dependencias (incluye devDependencies) ---
FROM base AS deps
COPY package.json package-lock.json ./
RUN npm ci

# --- Etapa build: genera el cliente Prisma y compila TypeScript ---
FROM deps AS build
COPY . .
RUN npx prisma generate
RUN npm run build

# --- Etapa runtime: imagen final, solo dependencias de produccion ---
FROM base AS runtime
ENV NODE_ENV=production
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --omit=dev

COPY --from=build /app/dist ./dist
COPY --from=build /app/prisma ./prisma
COPY --from=build /app/node_modules/.prisma ./node_modules/.prisma

EXPOSE 3001
CMD ["node", "dist/index.js"]
