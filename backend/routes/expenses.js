// routes/expenses.js
// This file defines all the API endpoints (routes) related to expenses.
// Each route handles a specific HTTP request (GET, POST, DELETE).

const express = require("express");
const router = express.Router();       // Create a mini Express app just for expense routes
const Expense = require("../models/Expense"); // Import the Expense model

// ------------------------------------------------------------------
// GET /api/expenses
// Purpose: Fetch and return ALL expenses from the database.
// ------------------------------------------------------------------
router.get("/", async (req, res) => {
  try {
    // find() with no arguments returns every document in the collection.
    // sort({ date: -1 }) shows the most recent expenses first.
    const expenses = await Expense.find().sort({ date: -1 });
    res.json(expenses); // Send the list of expenses back as JSON
  } catch (error) {
    res.status(500).json({ message: "Error fetching expenses", error: error.message });
  }
});

// ------------------------------------------------------------------
// POST /api/expenses
// Purpose: Create a new expense and save it to the database.
// Expects a JSON body like: { "item": "Coffee", "amount": 120, "date": "2026-08-13" }
// ------------------------------------------------------------------
router.post("/", async (req, res) => {
  try {
    const { item, amount, date } = req.body; // Extract fields sent from the frontend

    // Create a new Expense document using the Mongoose model
    const newExpense = new Expense({
      item,
      amount,
      date
    });

    // Save the new expense to MongoDB
    const savedExpense = await newExpense.save();

    // Respond with the saved expense (status 201 = "Created")
    res.status(201).json(savedExpense);
  } catch (error) {
    res.status(400).json({ message: "Error adding expense", error: error.message });
  }
});

// ------------------------------------------------------------------
// DELETE /api/expenses/:id
// Purpose: Delete a single expense by its MongoDB _id.
// The ":id" in the URL is a route parameter, accessible via req.params.id
// ------------------------------------------------------------------
router.delete("/:id", async (req, res) => {
  try {
    const deletedExpense = await Expense.findByIdAndDelete(req.params.id);

    if (!deletedExpense) {
      // No expense found with that id
      return res.status(404).json({ message: "Expense not found" });
    }

    res.json({ message: "Expense deleted successfully", deletedExpense });
  } catch (error) {
    res.status(500).json({ message: "Error deleting expense", error: error.message });
  }
});

// Export the router so it can be used in server.js
module.exports = router;
