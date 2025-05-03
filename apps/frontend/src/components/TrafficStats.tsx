import React from 'react';
import { TrafficData } from '@shared/traffic.interface';

interface TrafficStatsProps {
  data: TrafficData;
}

const TrafficStats: React.FC<TrafficStatsProps> = ({ data }) => {
  return (
    <div className="traffic-stats">
      <div className="stat-card">
        <h3>Visits</h3>
        <p>{data.visits}</p>
      </div>
      <div className="stat-card">
        <h3>Unique Visitors</h3>
        <p>{data.uniqueVisitors}</p>
      </div>
      <div className="stat-card">
        <h3>Page Views</h3>
        <p>{data.pageViews}</p>
      </div>
      <div className="stat-card">
        <h3>Average Duration</h3>
        <p>{data.averageDuration} seconds</p>
      </div>
      <div className="stat-card">
        <h3>Bounce Rate</h3>
        <p>{data.bounceRate}%</p>
      </div>
      <div className="stat-card">
        <h3>Date</h3>
        <p>{data.date.toDateString()}</p>
      </div>
    </div>
  );
};

export default TrafficStats;
