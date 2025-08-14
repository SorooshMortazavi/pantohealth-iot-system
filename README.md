# PANTOhealth IoT System (NestJS Monorepo)

## Apps
- **api**: REST API for signals
- **consumer**: RabbitMQ consumer that processes x-ray data and stores signals
- **producer**: Simple publisher that emits sample x-ray payloads

## Libs
- **common**: constants and shared types
- **database**: MongoDB/Mongoose connection
- **rabbitmq**: RMQ helpers
- **xray**: schema and service for signals

## Run with Docker (recommended)
1. Ensure Docker Desktop is running.
2. Start all services (MongoDB, RabbitMQ, API, Consumer, Producer)
   ```bash
   docker compose up -d
   ```
3. Send data (producer has a baked-in sample at /app/x-ray.json)
   - Trigger: `http://localhost:3002/send-sample`
   - Optional custom path inside container: `http://localhost:3002/send-sample?file=/app/x-ray.json`
4. Query API
   - List: `http://localhost:3000/signals`
   - Swagger: `http://localhost:3000/docs`

## Run locally (without containerizing apps)
1. Start infra only (MongoDB + RabbitMQ) via Compose
   ```bash
   docker compose up -d mongo rabbitmq
   ```
2. Set env (optional, defaults are fine)
   Copy `.env.example` to `.env` and tweak if needed
3. Start apps (in separate shells)
   ```bash
   npm run start:consumer
   npm run start:api
   npm run start:producer
   ```
4. Send data (uses local sample file)
   - Trigger: `http://localhost:3002/send-sample?file=x-ray.example.json`
5. Query API
   - List: `http://localhost:3000/signals`
   - Swagger: `http://localhost:3000/docs`

## Notes
- **ENV**: MONGODB_URI, RABBITMQ_URI, XRAY_QUEUE, PORT, PRODUCER_PORT
- **Pattern**: xray.ingest
- **Xray document**: deviceId, time, dataLength, dataVolume, raw, timestamps

## Testing
```bash
npm run test
```

## License
Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
