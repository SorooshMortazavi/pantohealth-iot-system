import { Controller, Logger } from '@nestjs/common';
import { EventPattern, Payload, Ctx, RmqContext } from '@nestjs/microservices';
import { XrayService } from '@app/xray/xray.service';
import { XRAY_INGEST_PATTERN } from '@app/common/constants';

@Controller()
export class ConsumerController {
  private readonly logger = new Logger(ConsumerController.name);
  constructor(private readonly xrayService: XrayService) {}

  @EventPattern(XRAY_INGEST_PATTERN)
  async handleXrayIngest(@Payload() data: any, @Ctx() context: RmqContext) {
    const channel = context.getChannelRef();
    const originalMsg = context.getMessage();
    try {
      await this.xrayService.processAndSave(data);
      channel.ack(originalMsg);
    } catch (err) {
      this.logger.error('Failed to process message', err as any);
      channel.nack(originalMsg, false, false);
    }
  }
}
