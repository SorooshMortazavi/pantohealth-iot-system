import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Xray } from './xray.schema';

interface IngestPayload {
  [deviceId: string]: {
    time: number;
    data: [number, [number, number, number]][];
  };
}

@Injectable()
export class XrayService {
  constructor(@InjectModel(Xray.name) private model: Model<Xray>) {}

  async processAndSave(payload: IngestPayload) {
    const deviceId = Object.keys(payload)[0];
    if (!deviceId) throw new Error('deviceId missing');
    const entry = payload[deviceId];
    const time = entry.time;
    const dataLength = Array.isArray(entry.data) ? entry.data.length : 0;
    const dataVolume = Buffer.byteLength(JSON.stringify(entry), 'utf8');

    return this.model.create({ deviceId, time, dataLength, dataVolume, raw: entry });
  }

  // Basic CRUD
  findAll(filter: any = {}, opts: { skip?: number; limit?: number; sort?: any } = {}) {
    const { skip = 0, limit = 50, sort = { createdAt: -1 } } = opts;
    return this.model.find(filter).skip(skip).limit(limit).sort(sort).exec();
  }

  findOne(id: string) {
    return this.model.findById(id).exec();
  }

  create(doc: Partial<Xray>) {
    return this.model.create(doc);
  }

  update(id: string, doc: Partial<Xray>) {
    return this.model.findByIdAndUpdate(id, doc, { new: true }).exec();
  }

  remove(id: string) {
    return this.model.findByIdAndDelete(id).exec();
  }
}
