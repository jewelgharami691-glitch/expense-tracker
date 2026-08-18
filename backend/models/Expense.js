// models/Expense.js
// This file defines the structure (schema) of an "Expense" document
// that will be stored in MongoDB, using Mongoose.

const mongoose = require("mongoose");

// Define the schema (the shape/rules of the data)
const expenseSchema = new mongoose.Schema({
  item: {
    type: String,       // The name of the expense item, e.g. "Groceries"
    required: true,     // This field must always be provided
    trim: true          // Removes extra spaces from the beginning/end
  },
  amount: {
    type: Number,        // The cost of the expense, e.g. 250.50
    required: true
  },
  date: {
    type: Date,           // The date the expense occurred
    required: true
  }
});

// Create a Mongoose model named "Expense" based on the schema above.
// Mongoose will automatically create/use a MongoDB collection called "expenses".
module.exports = mongoose.model("Expense", expenseSchema);
