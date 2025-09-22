import { useState, useEffect, useCallback } from 'react';
import { syncQueueService } from '../services/syncQueue';
import { apiService } from '../services/api';

export const useSync = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [syncQueue, setSyncQueue] = useState([]);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const syncExpenses = useCallback(async (expenses) => {
    if (!isOnline) {
      // Add to sync queue
      await syncQueueService.addToQueue(expenses);
      setSyncQueue(await syncQueueService.getQueue());
      return;
    }

    try {
      await apiService.addExpense(expenses);
      // Remove from sync queue if successful
      await syncQueueService.removeFromQueue(expenses);
    } catch (error) {
      console.error('Sync failed:', error);
      // Add to sync queue for retry
      await syncQueueService.addToQueue(expenses);
    }
    
    setSyncQueue(await syncQueueService.getQueue());
  }, [isOnline]);

  return {
    isOnline,
    syncQueue,
    syncExpenses
  };
};
