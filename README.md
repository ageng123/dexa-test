# Dexa Test

## Author
- Ageng Muhammad Wijayanto

## Tech Stack
- Next JS (Front End)
- Nest JS (API)
- RabbitMQ (Messaging Service)
- PostgresSQL (DB)
- docker (Containerization)
- Nx (Monorepo)
## Architecture
- Microservices with Monorepo using Nx
## How To Run It
- Services
  ```
    docker compose up --build 
  ```
- FE
  ```
    docker compose -f fe-docker-compose.yaml up --build 
  ```