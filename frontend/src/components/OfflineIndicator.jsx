import React from 'react';

const OfflineIndicator = ({ isOnline }) => {
  return (
    <div className={`status-indicator ${isOnline ? 'online' : 'offline'}`}>
      {isOnline ? '🟢 Online' : '🔴 Offline'}
    </div>
  );
};

export default OfflineIndicator;
