require("dotenv").config();
const express = require("express");
const app = express();
const port = 5500;

const cors = require("cors");
// CORS (Cross-Origin Resource Sharing) middleware package
app.use(cors());
// Enables CORS for all routes, allowing your API to accept requests from different domains (important for frontend-backend communication)

// db connection
const dbConnection = require("./db/dbConfig");

// JSON parsing middleware (BEFORE routes)
app.use(express.json());
// Adds middleware to automatically parse incoming JSON request bodies and make them available in req.body
app.use(express.urlencoded({ extended: true }));
// Adds middleware to parse URL-encoded data (form submissions)

// Import route files
const userRoutes = require("./routes/userRoute");
const questionRoutes = require("./routes/questionRoute");
const answerRoutes = require("./routes/answerRoute");
// Loads three separate route modules that handle different parts of your API (users, questions, answers)

// Route middlewares
app.use("/api/users", userRoutes);
app.use("/api/questions", questionRoutes);
app.use("/api/answers", answerRoutes);
// Mounts each route module at a specific path prefix

// Test database connection
async function start() {
  try {
    const result = await dbConnection.execute("SELECT 'db connected'");
    console.log("✅ Connected to MySQL Database:", result[0]);
  } catch (error) {
    console.log("❌ Database connection error:", error.message);
  }
}

start();
// Calls the database connection test function immediately when the server starts
app.listen(port, (err) => {
  if (err) {
    console.log("❌ Server start error:", err);
  } else {
    console.log(`✅ Server listening on port ${port}`);
    console.log("📍 Routes ready: /api/users, /api/questions, /api/answers");
  }
});

// result[0] - Contains the actual data returned by your query(data rows)
// Summary
// This is the main entry point of an Express.js REST API server. It sets up a web server on port 5500 that handles three main resources: users, questions, and answers. The server configures essential middleware (CORS for cross-origin requests, JSON parsing for request bodies), connects to a MySQL database, and organizes the API into three route modules mounted at /api/users, /api/questions, and /api/answers. When started, it tests the database connection and confirms the server is running properly with helpful console messages.