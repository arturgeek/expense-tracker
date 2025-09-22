import React, { useState, useEffect } from 'react';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import SyncStatus from './components/SyncStatus';
import OfflineIndicator from './components/OfflineIndicator';
import { useExpenses } from './hooks/useExpenses';
import { useSync } from './hooks/useSync';

function App() {
  const { expenses, addExpense, loadExpenses } = useExpenses();
  const { isOnline, syncQueue, syncExpenses } = useSync();

  useEffect(() => {
    loadExpenses();
  }, [loadExpenses]);

  const handleAddExpense = async (expenseData) => {
    const newExpense = {
      ...expenseData,
      id: Date.now().toString(),
      timestamp: new Date().toISOString()
    };

    addExpense(newExpense);
    
    if (isOnline) {
      await syncExpenses([newExpense]);
    }
  };

  return (
    <div className="App">
      <header>
        <h1>💰 Expense Tracker</h1>
        <OfflineIndicator isOnline={isOnline} />
        <SyncStatus queueLength={syncQueue.length} />
      </header>
      
      <main>
        <ExpenseForm onSubmit={handleAddExpense} />
        <ExpenseList expenses={expenses} />
      </main>
    </div>
  );
}

export default App;
