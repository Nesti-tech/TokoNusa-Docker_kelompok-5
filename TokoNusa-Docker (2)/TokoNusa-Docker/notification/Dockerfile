
# Tahap 1: Instalasi dependensi
FROM node:22-alpine AS builder

WORKDIR /app

COPY package*.json ./

RUN npm install --omit=dev

# Tahap 2: Menjalankan aplikasi
FROM node:22-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production

COPY --from=builder /app/node_modules ./node_modules

COPY --chown=node:node server.js ./

USER node

EXPOSE 3001

CMD ["node", "server.js"]
