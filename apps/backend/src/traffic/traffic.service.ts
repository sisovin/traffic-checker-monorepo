import { Injectable } from '@nestjs/common';
import { TrafficDTO } from './dto/traffic.dto';
import { TrafficData } from 'packages/shared/src/traffic.interface';

@Injectable()
export class TrafficService {
  private trafficData: TrafficData[] = [];

  async getTrafficData(url: string): Promise<TrafficData> {
    return this.trafficData.find(data => data.url === url);
  }

  async refreshTrafficData(trafficDTO: TrafficDTO): Promise<TrafficData> {
    const existingDataIndex = this.trafficData.findIndex(data => data.url === trafficDTO.url);
    if (existingDataIndex !== -1) {
      this.trafficData[existingDataIndex] = trafficDTO;
    } else {
      this.trafficData.push(trafficDTO);
    }
    return trafficDTO;
  }

  async getTrafficHistory(): Promise<TrafficData[]> {
    return this.trafficData;
  }
}
