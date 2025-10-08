const { StatusCodes } = require("http-status-codes");
const jwt = require("jsonwebtoken");
//  JSON Web Token library used to create and verify authentication tokens.
async function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
  //  req incoming data from the client
  // res (response) - used to send data back to the client
  // next - a function to call when authentication succeeds, passing control to the next handler
  // Retrieves the Authorization header from the incoming request. This is where the client should send their authentication token.
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res
      .status(StatusCodes.UNAUTHORIZED)
      .json({ msg: "Authentication invalid" });
  }
  // Making sure the header exists AND  the token starts with "Bearer "
  // if not, state an err msg and stop execution
  const token = authHeader.split(" ")[1];
  console.log(authHeader);
  console.log(token);
  // Extracting the token: Splits the header by spaces. If the header is "Bearer xyz123token", this creates an array ["Bearer", "xyz123token"] and takes index [1] to get just the token part.
  try {
    const { username, userid } = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { username, userid };
    //Attaching user info to the request: stores the decoded user information on the request object so that later route handlers can access who the authenticated user is.
    next();
    // Passing control forward: Calls the next() function to tell Express "authentication succeeded, continue to the next middleware or route handler."
  } catch (error) {
    return res
      .status(StatusCodes.UNAUTHORIZED)
      .json({ msg: "Authentication invalid" });
  }
}
// Verifying the token: Using the JWT library to check if the token is valid and hasn't been tampered with. It uses a secret key (stored in environment variables) to decode and verify. If successful, it extracts username and userid from the token

module.exports = authMiddleware;
// Summary: This middleware acts as a security guard. It checks every request for a valid JWT token in the Authorization header. If valid, it extracts user info and allows the request to proceed. If not, it immediately rejects the request with a 401 error.

// Authentication Middleware Explained 🔐
// Let me break this down like you're explaining a bouncer at a club to a friend!

// What's This Whole Thing About?
// This code is like a security guard for your website. It sits between the front-end (what users see) and back-end (your server with all the data). Every time someone tries to access protected stuff, this guard checks: "Do you have a valid ticket?"

// Line-by-Line Breakdown
// The Setup
// javascript
// const { StatusCodes } = require("http-status-codes");
// const jwt = require("jsonwebtoken");
// What it does: Importing tools we need.

// StatusCodes: Pre-made error codes (like 401 = "You're not allowed!")
// jwt: A library that handles special encrypted "tickets" (tokens)
// Front-end → Back-end: These are back-end tools. The front-end doesn't see this code.

// The Main Function
// javascript
// async function authMiddleware(req, res, next) {
// What it does: Creating our security guard function.

// req (request): Info coming FROM the front-end
// res (response): What we send BACK to the front-end
// next: Function that says "okay, let them through!"
// Think of it like: A checkpoint at an airport. req is your passport, res is the security officer's decision, next means "board the plane."

// Looking for the "Ticket"
// javascript
// const authHeader = req.headers.authorization;
// What it does: Checking if the user sent authentication info.

// Front-end → Back-end: When your front-end makes a request (like fetching user data), it should include a special header:

// javascript
// // Front-end example
// fetch('/api/protected-data', {
//   headers: {
//     'Authorization': 'Bearer abc123token'
//   }
// })
// Checking If Ticket Exists
// javascript
// if (!authHeader || !authHeader.startsWith("Bearer ")) {
//   return res
//     .status(StatusCodes.UNAUTHORIZED)
//     .json({ msg: "Authentication invalid" });
// }
// What it does:

// IF there's no authorization header OR it doesn't start with "Bearer "
// THEN reject them with error 401 (Unauthorized)
// Think of it like:

// Guard: "Do you have a ticket?"
// Person: "Uhh, no..."
// Guard: "DENIED! 🚫"
// Back-end → Front-end: Sends back { msg: "Authentication invalid" } which your front-end can display as an error message.

// Extracting the Token
// javascript
// const token = authHeader.split(" ")[1];
// console.log(authHeader);
// console.log(token);
// What it does: Taking the actual token from "Bearer abc123token"

// split(" ") breaks it into: ["Bearer", "abc123token"]
// [1] grabs the second part: "abc123token"
// Example:

// Input: "Bearer eyJhbGc12345"
// Output: "eyJhbGc12345" (just the token)
// The console.log lines are for debugging (checking what the code is doing).

// Verifying the Token (The Important Part!)
// javascript
// try {
//   const { username, userid } = jwt.verify(token, process.env.JWT_SECRET);
//   req.user = { username, userid };
//   next();
// }
// What it does:

// Decrypt and verify the token using a secret password (JWT_SECRET)
// Extract the username and userid from inside the token
// Attach this info to the request so other functions can use it
// Call next() to let them through to the actual protected route
// Think of it like:

// Guard scans your ticket with a special scanner
// Scanner confirms: "This is real! It belongs to John, ID #42"
// Guard writes your name on a wristband and lets you in
// How tokens are created (front-end/back-end flow):

// User logs in on front-end
// Back-end creates a token: jwt.sign({ username: "john", userid: 42 }, SECRET)
// Front-end stores this token (usually in localStorage)
// Front-end sends token with every request
// This middleware verifies it's legit!
// Catching Fake Tokens
// javascript
// catch (error) {
//   return res
//     .status(StatusCodes.UNAUTHORIZED)
//     .json({ msg: "Authentication invalid" });
// }
// What it does: If the token is fake, expired, or tampered with, reject them.

// Think of it like: Scanner beeps red = "This ticket is fake! GET OUT!"

// Exporting
// javascript
// module.exports = authMiddleware;
// What it does: Makes this function available to use in other files.

// Usage in other files:

// javascript
// const authMiddleware = require('./authMiddleware');

// // Protect this route
// app.get('/api/user-profile', authMiddleware, (req, res) => {
//   // Only runs if authMiddleware calls next()
//   res.json({ user: req.user }); // Can access req.user now!
// });
// The Full Picture: Front-End ↔ Back-End
// 1️⃣ User Logs In
// Front-end: Sends username/password
// Back-end: Creates a JWT token and sends it back
// 2️⃣ User Tries to Access Protected Data
// Front-end: Sends request with token in header
// Back-end: This middleware checks the token
// ✅ Valid? → Continue to actual function
// ❌ Invalid? → Send error back to front-end
// 3️⃣ Front-End Shows Result
// Success: Display the data
// Error: Show "Please log in again"
// TL;DR: This code is a bouncer that checks if users have a valid "ticket" (JWT token) before letting them access protected stuff on your server. No valid ticket = no entry! 🎫🚫
