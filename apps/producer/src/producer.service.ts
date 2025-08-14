import { Injectable } from '@nestjs/common';
import { ClientProxy, ClientProxyFactory, Transport } from '@nestjs/microservices';
import { XRAY_INGEST_PATTERN, XRAY_QUEUE } from '@app/common/constants';
import * as fs from 'node:fs';
import * as path from 'node:path';

@Injectable()
export class ProducerService {
  private client: ClientProxy;

  constructor() {
    this.client = ClientProxyFactory.create({
      transport: Transport.RMQ,
      options: {
        urls: [process.env.RABBITMQ_URI || 'amqp://localhost:5672'],
        queue: XRAY_QUEUE,
        queueOptions: { durable: true },
      },
    });
  }

  async sendSampleFromFile(file?: string) {
    const effective = file || '/app/x-ray.json';
    const filePath = path.resolve(effective);
    const text = fs.readFileSync(filePath, 'utf-8');
    const payload = JSON.parse(text);
    return this.client.emit(XRAY_INGEST_PATTERN, payload).toPromise();
  }
}
