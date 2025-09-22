import React from 'react';

const SyncStatus = ({ queueLength }) => {
  if (queueLength === 0) {
    return null;
  }

  return (
    <div className="sync-status">
      <span>📤 {queueLength} expense(s) waiting to sync</span>
    </div>
  );
};

export default SyncStatus;
