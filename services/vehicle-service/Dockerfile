FROM node:20-bookworm-slim

WORKDIR /app

RUN corepack enable && corepack prepare pnpm@9.15.4 --activate

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY services/vehicle-service/package.json ./services/vehicle-service/package.json
COPY services/vehicle-service/prisma ./services/vehicle-service/prisma

RUN corepack pnpm install --frozen-lockfile --filter vehicle-service...

COPY services/vehicle-service ./services/vehicle-service

WORKDIR /app/services/vehicle-service

RUN corepack pnpm exec prisma generate
RUN corepack pnpm run build

ENV NODE_ENV=production
ENV PORT=3000

EXPOSE 3000

CMD ["node", "dist/main.js"]
