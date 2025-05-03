import axios from 'axios';
import { TrafficDTO } from '@shared/traffic.dto';
import { ApiResponseDTO } from '@shared/api-response.dto';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export const fetchTrafficData = async (url: string): Promise<TrafficDTO> => {
  try {
    const response = await axios.get<ApiResponseDTO<TrafficDTO>>(`${API_BASE_URL}/traffic/${encodeURIComponent(url)}`);
    if (response.data.success) {
      return response.data.data;
    } else {
      throw new Error(response.data.message);
    }
  } catch (error) {
    throw new Error('Failed to fetch traffic data');
  }
};
