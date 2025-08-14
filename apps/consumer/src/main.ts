import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions } from '@nestjs/microservices';
import { ConsumerModule } from './consumer.module';
import { RabbitmqModule } from '@app/rabbitmq/rabbitmq.module';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    ConsumerModule,
    RabbitmqModule.getServerOptions(),
  );
  await app.listen();
}
bootstrap();
