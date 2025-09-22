const STORAGE_KEY = 'expense_tracker_expenses';

export const storageService = {
  async getExpenses() {
    try {
      const expenses = localStorage.getItem(STORAGE_KEY);
      return expenses ? JSON.parse(expenses) : [];
    } catch (error) {
      console.error('Failed to get expenses from storage:', error);
      return [];
    }
  },

  async saveExpenses(expenses) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
    } catch (error) {
      console.error('Failed to save expenses to storage:', error);
    }
  }
};
