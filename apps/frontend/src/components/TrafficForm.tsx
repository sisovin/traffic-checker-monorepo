import React, { useState } from 'react';

interface TrafficFormProps {
  onSearch: (url: string) => void;
}

const TrafficForm: React.FC<TrafficFormProps> = ({ onSearch }) => {
  const [url, setUrl] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(url);
  };

  return (
    <form onSubmit={handleSubmit} className="traffic-form">
      <input
        type="text"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="Enter URL"
        className="url-input"
      />
      <button type="submit" className="search-button">
        Search
      </button>
    </form>
  );
};

export default TrafficForm;
