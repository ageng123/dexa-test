FROM node:23-alpine as builder
WORKDIR /app

COPY services/hris ./

COPY .env ./.env

RUN rm -rf project.json

RUN apk add --no-cache python3 make g++ bash
RUN corepack enable
RUN pnpm set config ignore-scripts false
RUN pnpm install
RUN pnpm prisma generate
RUN pnpm build

FROM node:23-alpine as runner
WORKDIR /app

COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app ./
RUN ls -lh
RUN ls -lh dist


EXPOSE 3001
CMD ["node", "dist/apps/employee_service/main.js"]
