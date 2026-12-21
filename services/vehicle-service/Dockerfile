FROM node:20-bookworm-slim

RUN apt-get update && apt-get install -y --no-install-recommends openssl ca-certificates && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Copy the existing pnpm dependency store and workspace links.
COPY node_modules ./node_modules
COPY services/vehicle-service ./services/vehicle-service

WORKDIR /app/services/vehicle-service

# Generate Prisma Client for the container environment and compile NestJS.
RUN ./node_modules/.bin/prisma generate
RUN ./node_modules/.bin/nest build

ENV NODE_ENV=production
ENV PORT=3000

EXPOSE 3000

CMD ["node", "dist/main.js"]
