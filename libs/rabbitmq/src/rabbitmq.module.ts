import { DynamicModule, Global, Module } from '@nestjs/common';
import { ClientsModule, Transport, type RmqOptions } from '@nestjs/microservices';
import { XRAY_QUEUE } from '@app/common/constants';

@Global()
@Module({})
export class RabbitmqModule {
  static registerClient(queue = XRAY_QUEUE): DynamicModule {
    return ClientsModule.register([
      {
        name: 'RMQ_CLIENT',
        transport: Transport.RMQ,
        options: {
          urls: [process.env.RABBITMQ_URI || 'amqp://localhost:5672'] as string[],
          queue,
          queueOptions: {
            durable: true,
          },
        },
      },
    ]);
  }

  static getServerOptions(queue = XRAY_QUEUE): RmqOptions {
    return {
      transport: Transport.RMQ,
      options: {
        urls: [process.env.RABBITMQ_URI || 'amqp://localhost:5672'] as string[],
        queue,
        queueOptions: {
          durable: true,
        },
        noAck: false,
        prefetchCount: 10,
      },
    };
  }
}
