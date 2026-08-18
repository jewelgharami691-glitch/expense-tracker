

import { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "./components/Navbar.jsx";
import ExpenseForm from "./components/ExpenseForm.jsx";
import ExpenseList from "./components/ExpenseList.jsx";

// Base URL of our backend API.
// Change this if your backend runs on a different port.
const API_URL = "http://localhost:5000/api/expenses";

function App() {
  // "expenses" holds the array of all expense objects fetched from the backend
  const [expenses, setExpenses] = useState([]);

  // ------------------------------------------------------------------
  // Fetch all expenses from the backend when the component first loads.
  // The empty dependency array [] means this runs only ONCE (on mount).
  // ------------------------------------------------------------------
  useEffect(() => {
    fetchExpenses();
  }, []);

  // Function to GET all expenses from the backend
  const fetchExpenses = async () => {
    try {
      const response = await axios.get(API_URL);
      setExpenses(response.data);
    } catch (error) {
      console.error("Error fetching expenses:", error);
    }
  };

  // Function to POST (add) a new expense, called from ExpenseForm
  const handleAddExpense = async (newExpense) => {
    try {
      const response = await axios.post(API_URL, newExpense);
      // Add the newly created expense (returned by the server) to our local state
      setExpenses((prevExpenses) => [response.data, ...prevExpenses]);
    } catch (error) {
      console.error("Error adding expense:", error);
    }
  };

  // Function to DELETE an expense by id, called from ExpenseList
  const handleDeleteExpense = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      // Remove the deleted expense from our local state
      setExpenses((prevExpenses) =>
        prevExpenses.filter((expense) => expense._id !== id)
      );
    } catch (error) {
      console.error("Error deleting expense:", error);
    }
  };

  // Calculate the total of all expense amounts
  const totalAmount = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  return (
    <div>
      <Navbar />

      <div className="container">
        {/* Form to add a new expense */}
        <ExpenseForm onAddExpense={handleAddExpense} />

        {/* List of all current expenses */}
        <ExpenseList expenses={expenses} onDeleteExpense={handleDeleteExpense} />

        {/* Running total of all expenses */}
        <div className="total">
          Total: ${totalAmount.toFixed(2)}
        </div>
      </div>
    </div>
  );
}

export default App;
