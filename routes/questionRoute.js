const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
// Import Express framework
// Create a router to handle different URL paths
// Import authentication middleware (checks if user is logged in)

// Import controller functions
const {
  createQuestion,
  getAllQuestions,
  getSingleQuestion,
} = require("../controller/QuestionController");

// POST - Create a new question (REQUIRES AUTH)
router.post("/", authMiddleware, createQuestion);

// GET - Get all questions (PUBLIC - NO AUTH)
router.get("/", getAllQuestions);

// GET - Get single question (PUBLIC - NO AUTH)
router.get("/:questionid", getSingleQuestion);

module.exports = router;

// const express = require("express");
// const router = express.Router();
// const db = require("../db/dbConfig");
// const authMiddleware = require("../middleware/authMiddleware");
// // Import Express framework
// // Create a router to handle different URL paths
// // Import database connection
// // Import authentication middleware (checks if user is logged in)

// // POST - Create a new question (REQUIRES AUTH) ← Auth added here
// router.post("/", authMiddleware, async (req, res) => {
//   const { question, question_description, tag } = req.body;
//   const userid = req.user.userid;
//   // Creates a POST endpoint at the base path "/"
//   // authMiddleware means user MUST be logged in to access this
//   // async allows us to wait for database operations
//   // Extract question data from the request body
//   // Get the user's ID (provided by authMiddleware after login verification)
//   if (!question || !question_description) {
//     return res.status(400).json({
//       msg: "Please provide all required fields",
//     });
//   }
//   // Check if question and description exist
//   // Send error 400 (Bad Request) if missing
//   if (question.trim() === "" || question_description.trim() === "") {
//     return res.status(400).json({
//       msg: "Question and description cannot be empty",
//     });
//   }
//   // Check if fields are not just empty spaces
//   // .trim() removes whitespace from start/end
//   try {
//     const questionid = `Q${Date.now()}${Math.random()
//       .toString(36)
//       .substring(2, 9)}`;
//     // Generate a unique ID for the question
//     // Random string for extra uniqueness
//     const sql = `
//       INSERT INTO questions (questionid, userid, title, description, tag)
//       VALUES (?, ?, ?, ?, ?)
//     `;
//     // SQL query to insert new question into database
//     await db.execute(sql, [
//       questionid,
//       userid,
//       question,
//       question_description,
//       tag || null,
//     ]);
// // Execute the SQL query
// // Replace ? with actual values in order
// // tag || null means if tag doesn't exist, use null
//     res.status(201).json({
//       msg: "Question created successfully",
//       questionid: questionid,
//     });
// //     Send success response (201 = Created)
// // Return the new question ID
//   } catch (err) {
//     console.error("Error creating question:", err);
//     res.status(500).json({
//       msg: "An unexpected error occurred.",
//       error: err.message,
//     });
//   }
// });
// // If anything goes wrong, catch the error

// // GET - Get all questions (PUBLIC - NO AUTH) ← No auth needed
// router.get("/", async (req, res) => {
//   try {
//     const [rows] = await db.execute(`
//       SELECT q.id, q.questionid, q.title, q.description, q.tag, u.username
//       FROM questions q
//       JOIN users u ON q.userid = u.userid
//       ORDER BY q.id DESC
//     `);
//     // Query database to get all questions
//     // u.userid = userid from the users table
//     res.json({ questions: rows });
//     // Send back all questions as JSON
//   } catch (err) {
//     res.status(500).json({
//       msg: "Error fetching questions",
//       error: err.message,
//     });
//   }
// });

// // GET - Get single question (PUBLIC - NO AUTH) ← No auth needed
// router.get("/:questionid", async (req, res) => {
//   const { questionid } = req.params;

//   try {
//     const [rows] = await db.execute(
//       `
//       SELECT q.id, q.questionid, q.title, q.description, q.tag, u.username
//       FROM questions q
//       JOIN users u ON q.userid = u.userid
//       WHERE q.questionid = ?
//     `,
//       [questionid]
//     );
//     // Query for ONE specific question matching the ID
//     // WHERE q.questionid = ? filters to just that question
//     if (rows.length === 0) {
//       return res.status(404).json({ msg: "Question not found" });
//     }
//     // If no question found, send 404 error
//     res.json({ question: rows[0] });
//     // Send back the first (and only) question found
//   } catch (err) {
//     res.status(500).json({
//       msg: "Error fetching question",
//       error: err.message,
//     });
//   }
// });

// module.exports = router;
