import React from 'react';
import { TrafficData } from '@shared/traffic.interface';

interface TrafficResultProps {
  data: TrafficData;
}

const TrafficResult: React.FC<TrafficResultProps> = ({ data }) => {
  return (
    <div className="traffic-result">
      <h2>Traffic Data for {data.url}</h2>
      <ul>
        <li>Visits: {data.visits}</li>
        <li>Unique Visitors: {data.uniqueVisitors}</li>
        <li>Page Views: {data.pageViews}</li>
        <li>Average Duration: {data.averageDuration} seconds</li>
        <li>Bounce Rate: {data.bounceRate}%</li>
        <li>Date: {data.date.toDateString()}</li>
      </ul>
    </div>
  );
};

export default TrafficResult;
