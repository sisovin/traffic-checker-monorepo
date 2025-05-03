import React, { useState } from 'react';
import TrafficForm from './TrafficForm';
import TrafficResult from './TrafficResult';
import TrafficStats from './TrafficStats';
import { TrafficData } from '@shared/traffic.interface';
import { TrafficDTO } from '@shared/traffic.dto';
import { fetchTrafficData } from '../lib/api-client';

const TrafficChecker: React.FC = () => {
  const [trafficData, setTrafficData] = useState<TrafficData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (url: string) => {
    setLoading(true);
    setError(null);

    try {
      const data: TrafficDTO = await fetchTrafficData(url);
      setTrafficData(data);
    } catch (err) {
      setError('Failed to fetch traffic data');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="traffic-checker">
      <TrafficForm onSearch={handleSearch} />
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      {trafficData && (
        <>
          <TrafficResult data={trafficData} />
          <TrafficStats data={trafficData} />
        </>
      )}
    </div>
  );
};

export default TrafficChecker;
