import { Controller, Get, Query } from '@nestjs/common';
import { ProducerService } from './producer.service';

@Controller()
export class ProducerController {
  constructor(private readonly producerService: ProducerService) {}

  @Get('send-sample')
  send(@Query('file') file?: string) {
    return this.producerService.sendSampleFromFile(file);
  }
}
