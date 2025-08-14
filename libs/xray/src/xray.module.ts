import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Xray, XraySchema } from './xray.schema';
import { XrayService } from './xray.service';

@Module({
  imports: [MongooseModule.forFeature([{ name: Xray.name, schema: XraySchema }])],
  providers: [XrayService],
  exports: [MongooseModule, XrayService],
})
export class XrayModule {}
