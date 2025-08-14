import { NestFactory } from '@nestjs/core';
import { ProducerModule } from './producer.module';

async function bootstrap() {
  const app = await NestFactory.create(ProducerModule);
  await app.listen(process.env.PRODUCER_PORT ? Number(process.env.PRODUCER_PORT) : 3002);
}
bootstrap();
