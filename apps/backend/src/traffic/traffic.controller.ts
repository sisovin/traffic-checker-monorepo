import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { TrafficService } from './traffic.service';
import { TrafficDTO } from './dto/traffic.dto';
import { ApiResponseDTO } from './dto/api-response.dto';

@Controller('traffic')
export class TrafficController {
  constructor(private readonly trafficService: TrafficService) {}

  @Get(':url')
  async getTrafficData(@Param('url') url: string): Promise<ApiResponseDTO> {
    const trafficData = await this.trafficService.getTrafficData(url);
    return { success: true, data: trafficData };
  }

  @Post('refresh')
  async refreshTrafficData(@Body() trafficDTO: TrafficDTO): Promise<ApiResponseDTO> {
    const refreshedData = await this.trafficService.refreshTrafficData(trafficDTO);
    return { success: true, data: refreshedData };
  }

  @Get('history')
  async getTrafficHistory(): Promise<ApiResponseDTO> {
    const trafficHistory = await this.trafficService.getTrafficHistory();
    return { success: true, data: trafficHistory };
  }
}
