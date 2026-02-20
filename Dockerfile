FROM node:18-bullseye-slim AS builder
WORKDIR /app

# Install pnpm via corepack and install deps
COPY package.json pnpm-lock.yaml ./
RUN corepack enable && corepack prepare pnpm@latest --activate
# Allow pnpm to update the lockfile if package.json differs from pnpm-lock.yaml
# (avoids build-time failure when manifest and lockfile are out-of-sync)
RUN pnpm install

# Copy everything and build the Vite app
COPY . .
RUN pnpm vite build

FROM node:18-bullseye-slim AS runner
WORKDIR /app

## Reuse node_modules from builder to avoid reinstalling during image creation
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY server.ts loadEnv.js ./

EXPOSE 3344

# Run the TypeScript server using the tsx runner from node_modules
## Execute the shell wrapper for tsx via sh so the shebang/wrapper runs correctly
CMD ["sh","-c","./node_modules/.bin/tsx server.ts"]
