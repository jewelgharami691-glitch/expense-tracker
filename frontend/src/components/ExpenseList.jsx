// components/ExpenseList.jsx
// This component displays the list of all expenses.
// It receives the "expenses" array and an "onDeleteExpense" function as props from App.jsx.

function ExpenseList({ expenses, onDeleteExpense }) {
  // If there are no expenses yet, show a friendly message
  if (expenses.length === 0) {
    return <p>No expenses added yet.</p>;
  }

  return (
    <div className="expense-list">
      {expenses.map((expense) => (
        <div className="expense-item" key={expense._id}>
          <div className="expense-info">
            <p><strong>{expense.item}</strong></p>
            {/* Format the date nicely (just the date part, no time) */}
            <p>{new Date(expense.date).toLocaleDateString()}</p>
          </div>

          <div className="expense-actions">
            <span>${expense.amount.toFixed(2)}</span>
            {" "}
            <button onClick={() => onDeleteExpense(expense._id)}>
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ExpenseList;
