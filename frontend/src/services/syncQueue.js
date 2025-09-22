const SYNC_QUEUE_KEY = 'expense_tracker_sync_queue';

export const syncQueueService = {
  async getQueue() {
    try {
      const queue = localStorage.getItem(SYNC_QUEUE_KEY);
      return queue ? JSON.parse(queue) : [];
    } catch (error) {
      console.error('Failed to get sync queue:', error);
      return [];
    }
  },

  async addToQueue(expenses) {
    try {
      const currentQueue = await this.getQueue();
      const newQueue = [...currentQueue, ...expenses];
      localStorage.setItem(SYNC_QUEUE_KEY, JSON.stringify(newQueue));
    } catch (error) {
      console.error('Failed to add to sync queue:', error);
    }
  },

  async removeFromQueue(expenses) {
    try {
      const currentQueue = await this.getQueue();
      const newQueue = currentQueue.filter(item => 
        !expenses.some(expense => expense.id === item.id)
      );
      localStorage.setItem(SYNC_QUEUE_KEY, JSON.stringify(newQueue));
    } catch (error) {
      console.error('Failed to remove from sync queue:', error);
    }
  }
};
