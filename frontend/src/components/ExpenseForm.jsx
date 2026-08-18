// components/ExpenseForm.jsx
// This component renders a form that lets the user add a new expense.
// It manages its own input fields using useState, and calls the
// "onAddExpense" function (passed down from App.jsx) when the form is submitted.

import { useState } from "react";

function ExpenseForm({ onAddExpense }) {
  // Local state to hold the values typed into the form fields
  const [item, setItem] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");

  // This function runs when the user clicks the "Add Expense" button
  const handleSubmit = (e) => {
    e.preventDefault(); // Stop the page from reloading (default form behavior)

    // Basic validation: don't allow empty fields
    if (!item || !amount || !date) {
      alert("Please fill in all fields.");
      return;
    }

    // Build the new expense object to send to the parent component
    const newExpense = {
      item,
      amount: parseFloat(amount), // Convert the string input to a number
      date
    };

    // Call the function passed from App.jsx to actually save the expense
    onAddExpense(newExpense);

    // Clear the form fields after submitting
    setItem("");
    setAmount("");
    setDate("");
  };

  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Item name (e.g. Groceries)"
        value={item}
        onChange={(e) => setItem(e.target.value)}
      />

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        min="0"
        step="0.01"
      />

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <button type="submit">Add Expense</button>
    </form>
  );
}

export default ExpenseForm;
