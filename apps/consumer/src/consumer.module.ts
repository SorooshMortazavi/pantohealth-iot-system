import { Module } from '@nestjs/common';
import { ConsumerController } from './consumer.controller';
import { ConsumerService } from './consumer.service';
import { DatabaseModule } from '@app/database/database.module';
import { XrayModule } from '@app/xray/xray.module';
import { CommonModule } from '@app/common/common.module';

@Module({
  imports: [CommonModule, DatabaseModule, XrayModule],
  controllers: [ConsumerController],
  providers: [ConsumerService],
})
export class ConsumerModule {}
