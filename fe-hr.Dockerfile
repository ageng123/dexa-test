FROM node:23-alpine as builder

# Set the working directory to the root of the monorepo
WORKDIR /app

# Copy necessary files for root-level operations
COPY package.json nx.json pnpm-lock.yaml pnpm-workspace.yaml tsconfig.json tsconfig.base.json ./

# Copy entire packages directory (adjust as necessary for your specific structure)
COPY packages ./packages/
COPY apps/hr-app ./apps/hr-app
RUN apk add --no-cache python3 make g++ bash
# Install dependencies and Lerna globally
RUN corepack enable
RUN node -v

RUN npm install -g nx

RUN pnpm install
RUN nx sync
RUN nx build axios-client
# Switch to the specific app directory within the Docker context
WORKDIR /app/apps/hr-app

# Copy the specific app's files
COPY /apps/hr-app ./
COPY .env ./.env

RUN pnpm set config ignore-scripts false

# Install dependencies and build the appe
RUN pnpm install
RUN pnpm build

# Set up production stage
FROM node:23-alpine as production
WORKDIR /app

# Create a non-root user and switch to it
RUN addgroup -g 1001 -S nodejs
RUN adduser -S hr-app -u 1001


# Copy built artifacts and node_modules from builder
COPY --from=builder /app/apps/hr-app/.next/standalone ./
COPY --from=builder /app/apps/hr-app/public ./apps/hr-app/.next/public
COPY --from=builder /app/apps/hr-app/public ./apps/hr-app/public
COPY --from=builder /app/apps/hr-app/.next/static ./apps/hr-app/.next/static
COPY --from=builder /app/apps/hr-app/.next/static ./apps/hr-app/static

# ⬇️ Fix ownership so `backoffice` user can write if needed
RUN chown -R hr-app:nodejs /app

# Switch to non-root user *after* changing permissions
USER hr-app
EXPOSE 3000

# Start the application
CMD ["node", "apps/hr-app/server.js"]

