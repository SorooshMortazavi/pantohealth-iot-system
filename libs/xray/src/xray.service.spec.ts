import { Test, TestingModule } from '@nestjs/testing';
import { XrayService } from './xray.service';
import { getModelToken } from '@nestjs/mongoose';

describe('XrayService', () => {
  let service: XrayService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        XrayService,
        { provide: getModelToken('Xray'), useValue: { create: jest.fn(async (d) => d), find: jest.fn() } },
      ],
    }).compile();

    service = module.get<XrayService>(XrayService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('computes dataLength and dataVolume', async () => {
    const payload = {
      dev123: {
        time: 123,
        data: [
          [1, [1, 2, 3]],
          [2, [4, 5, 6]],
        ],
      },
    } as any;

    const res = await service.processAndSave(payload);
    expect(res.deviceId).toBe('dev123');
    expect(res.time).toBe(123);
    expect(res.dataLength).toBe(2);
    expect(res.dataVolume).toBeGreaterThan(0);
  });
});
