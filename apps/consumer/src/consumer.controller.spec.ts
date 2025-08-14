import { Test } from '@nestjs/testing';
import { ConsumerController } from './consumer.controller';
import { XrayService } from '@app/xray/xray.service';

function createRmqContextMock() {
  const acked: any[] = [];
  const nacked: any[] = [];
  return {
    getChannelRef: () => ({
      ack: (m: any) => acked.push(m),
      nack: (m: any) => nacked.push(m),
    }),
    getMessage: () => ({}),
    acked,
    nacked,
  } as any;
}

describe('ConsumerController', () => {
  it('acks on success', async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [ConsumerController],
      providers: [
        { provide: XrayService, useValue: { processAndSave: jest.fn().mockResolvedValue({}) } },
      ],
    }).compile();

    const controller = moduleRef.get(ConsumerController);
    const ctx = createRmqContextMock();
    await controller.handleXrayIngest({ any: 'payload' }, ctx);
    expect(ctx.acked.length).toBe(1);
    expect(ctx.nacked.length).toBe(0);
  });

  it('nacks on failure', async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [ConsumerController],
      providers: [
        { provide: XrayService, useValue: { processAndSave: jest.fn().mockRejectedValue(new Error('boom')) } },
      ],
    }).compile();

    const controller = moduleRef.get(ConsumerController);
    const ctx = createRmqContextMock();
    await controller.handleXrayIngest({ any: 'payload' }, ctx);
    expect(ctx.acked.length).toBe(0);
    expect(ctx.nacked.length).toBe(1);
  });
});
