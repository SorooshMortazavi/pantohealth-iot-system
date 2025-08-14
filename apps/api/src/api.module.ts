import { Module } from '@nestjs/common';
import { ApiController } from './api.controller';
import { ApiService } from './api.service';
import { DatabaseModule } from '@app/database/database.module';
import { XrayModule } from '@app/xray/xray.module';
import { CommonModule } from '@app/common/common.module';

@Module({
  imports: [CommonModule, DatabaseModule, XrayModule],
  controllers: [ApiController],
  providers: [ApiService],
})
export class ApiModule {
  // Swagger setup placeholder
}
