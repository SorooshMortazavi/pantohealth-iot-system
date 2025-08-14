import { Module } from '@nestjs/common';
import { ProducerController } from './producer.controller';
import { ProducerService } from './producer.service';
import { RabbitmqModule } from '@app/rabbitmq/rabbitmq.module';
import { CommonModule } from '@app/common/common.module';

@Module({
  imports: [CommonModule, RabbitmqModule.registerClient()],
  controllers: [ProducerController],
  providers: [ProducerService],
})
export class ProducerModule {}
