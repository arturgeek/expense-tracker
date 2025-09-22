import { useState, useEffect, useCallback } from 'react';
import { storageService } from '../services/storage';

export const useExpenses = () => {
  const [expenses, setExpenses] = useState([]);

  const loadExpenses = useCallback(async () => {
    try {
      const savedExpenses = await storageService.getExpenses();
      setExpenses(savedExpenses);
    } catch (error) {
      console.error('Failed to load expenses:', error);
    }
  }, []);

  const addExpense = useCallback(async (expense) => {
    try {
      const newExpenses = [...expenses, expense];
      setExpenses(newExpenses);
      await storageService.saveExpenses(newExpenses);
    } catch (error) {
      console.error('Failed to save expense:', error);
    }
  }, [expenses]);

  return {
    expenses,
    addExpense,
    loadExpenses
  };
};
