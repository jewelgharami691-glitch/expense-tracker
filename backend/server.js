// server.js
// This is the main entry point of the backend application.
// It sets up the Express server, connects to MongoDB, and wires up the routes.

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config(); // Loads variables from the .env file into process.env

const expenseRoutes = require("./routes/expenses"); // Import our expense routes

const app = express();

// ------------------------------------------------------------------
// Middleware
// ------------------------------------------------------------------
app.use(cors());          // Allows the React frontend (different port) to call this API
app.use(express.json());  // Allows Express to understand JSON request bodies

// ------------------------------------------------------------------
// Routes
// Any request starting with /api/expenses will be handled by expenseRoutes
// ------------------------------------------------------------------
app.use("/api/expenses", expenseRoutes);

// A simple test route to check if the server is running
app.get("/", (req, res) => {
  res.send("Expense Tracker API is running...");
});

// ------------------------------------------------------------------
// Connect to MongoDB, then start the server
// ------------------------------------------------------------------
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB successfully");

    // Only start listening for requests AFTER the database connection succeeds
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Failed to connect to MongoDB:", error.message);
  });
