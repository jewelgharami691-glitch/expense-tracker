# Daily Expense Tracker (MERN Stack)

A very simple full-stack expense tracker built with **MongoDB, Express.js, React (Vite), and Node.js**.

## Features
- Add a new expense (item, amount, date)
- View all expenses
- Delete an expense
- See the total of all expenses

## Project Structure
```
expense-tracker/
├── backend/
│   ├── models/Expense.js
│   ├── routes/expenses.js
│   ├── server.js
│   └── .env
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── ExpenseForm.jsx
    │   │   └── ExpenseList.jsx
    │   ├── App.jsx
    │   └── main.jsx
    └── index.html
```

## Prerequisites
Before you start, make sure you have installed:
1. **Node.js** (v18 or later) — https://nodejs.org
2. **MongoDB** — either:
   - Installed locally (https://www.mongodb.com/try/download/community), OR
   - A free cloud database from **MongoDB Atlas** (https://www.mongodb.com/cloud/atlas)

---

## Step 1: Set up the Backend

1. Open a terminal and go into the backend folder:
   ```
   cd backend
   ```

2. Install the backend dependencies:
   ```
   npm install
   ```

3. Check the `.env` file. By default it points to a local MongoDB database:
   ```
   MONGO_URI=mongodb://127.0.0.1:27017/expense-tracker
   PORT=5000
   ```
   - If you're using **local MongoDB**, make sure the MongoDB service is running on your machine.
   - If you're using **MongoDB Atlas**, replace `MONGO_URI` with your Atlas connection string
     (looks like `mongodb+srv://username:password@cluster.mongodb.net/expense-tracker`).

4. Start the backend server:
   ```
   npm start
   ```
   You should see in the terminal:
   ```
   Connected to MongoDB successfully
   Server is running on http://localhost:5000
   ```

   Leave this terminal window running.

---

## Step 2: Set up the Frontend

1. Open a **new** terminal window (keep the backend one running) and go into the frontend folder:
   ```
   cd frontend
   ```

2. Install the frontend dependencies:
   ```
   npm install
   ```

3. Start the React development server:
   ```
   npm run dev
   ```

4. Vite will print a local URL, usually:
   ```
   http://localhost:5173
   ```
   Open that link in your browser.

---

## Step 3: Use the App

1. Fill in the **Item name**, **Amount**, and **Date** in the form and click **Add Expense**.
2. The expense will appear in the list below, and the **Total** at the bottom will update.
3. Click **Delete** next to any expense to remove it.

---

## How It Works (Quick Overview)
- The **React frontend** (port 5173) sends HTTP requests using **Axios** to the **Express backend** (port 5000).
- The **Express backend** uses **Mongoose** to read/write expense data in **MongoDB**.
- The three API endpoints are:
  - `GET /api/expenses` → fetch all expenses
  - `POST /api/expenses` → add a new expense
  - `DELETE /api/expenses/:id` → delete an expense by its ID

## Troubleshooting
- **"Failed to connect to MongoDB"**: Make sure MongoDB is installed and running locally, or that your Atlas connection string in `.env` is correct.
- **Frontend can't reach backend / network error**: Make sure the backend is running on port 5000 before starting the frontend.
- **CORS errors**: The backend already has `cors()` enabled, so this shouldn't happen unless the backend isn't running.
