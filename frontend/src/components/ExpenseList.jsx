import React from 'react';

const ExpenseList = ({ expenses }) => {
  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatAmount = (amount) => {
    return `$${amount.toFixed(2)}`;
  };

  if (expenses.length === 0) {
    return (
      <div className="expense-list">
        <h2>Your Expenses</h2>
        <p>No expenses recorded yet. Add your first expense above!</p>
      </div>
    );
  }

  return (
    <div className="expense-list">
      <h2>Your Expenses ({expenses.length})</h2>
      {expenses.map((expense) => (
        <div key={expense.id} className="expense-item">
          <div className="expense-header">
            <span className="expense-description">{expense.description}</span>
            <span className="expense-amount">{formatAmount(expense.amount)}</span>
          </div>
          <div className="expense-meta">
            <span>{expense.category}</span>
            <span>{formatDate(expense.timestamp)}</span>
          </div>
          {expense.place && (
            <div className="expense-meta">
              <span>📍 {expense.place}</span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default ExpenseList;
