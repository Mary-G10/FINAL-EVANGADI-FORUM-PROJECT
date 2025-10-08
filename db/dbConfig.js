const mysql2 = require("mysql2");

const dbConnection = mysql2.createPool(
  // creatpool use  Prevents Connection Overload, for fast performance
  // Instead of making a new connection every time you need data, you have a bunch of connections ready to go.
  // example Having multiple phone lines to a pizza place instead of just one. If one line is busy, you can use another!
  {
    user: process.env.USER,
    database: process.env.DATABASE,
    // Specifies which database to connect to. Also read from environment variables for security and flexibility across different environments
    host: "localhost",
    password: process.env.PASSWORD,
    // The MySQL user's password, read from environment variables to keep sensitive information out of your code.
    connectionLimit: 10,
    // only allow 10 connections at the same time
    // example, A multiplayer game that only allows 10 people to connect at once. This prevents your database from getting overwhelmed.
  }
);

module.exports = dbConnection.promise();
//  const mysql2 = require("mysql2");
// What it does: This grabs a special tool (library) called mysql2 that lets your JavaScript code talk to a MySQL database.
// Think of it like: Installing a translator app on your phone so you can talk to someone who speaks a different language.

// javascriptconst dbConnection = mysql2.createPool({
// What it does: This creates a "pool" of connections to your database. Instead of making a new connection every time you need data, you have a bunch ready to go.
// Think of it like: Having multiple phone lines to a pizza place instead of just one. If one line is busy, you can use another!

// javascript  user: process.env.USER,
//   database: process.env.DATABASE,
//   host: "localhost",
//   password: process.env.PASSWORD,
// What it does: These are your login credentials to access the database:

// user: Your database username (like your Instagram username)
// database: Which specific database you want to use (like choosing which game save file)
// host: Where the database lives - "localhost" means it's on your own computer
// password: Your secret password to get in

// The process.env part: This pulls secrets from a special hidden file (.env) so you don't put passwords directly in your code. (Never share passwords in your actual code files!)

// javascript  connectionLimit: 10,
// What it does: This says "only allow 10 connections at the same time"
// Think of it like: A multiplayer game that only allows 10 people to connect at once. This prevents your database from getting overwhelmed.

// javascriptmodule.exports = dbConnection.promise();
// What it does: This shares this connection pool with other files in your project, and .promise() makes it work with modern JavaScript (async/await).
// Think of it like: Putting your pizza place phone number on the fridge so everyone in the house can use it.

// How it relates to Frontend and Backend:
// Backend (where this code lives):

// This code runs on your server (backend)
// It's the middleman between your website and your database
// When someone clicks a button on your website, the backend uses this connection to grab data

// Frontend:

// The frontend (website that users see) never talks directly to the database
// Instead, the frontend sends requests to your backend like "Hey, get me all the users"
// The backend uses THIS connection to fetch that data
// Then sends it back to the frontend to display

// Example flow:

// User clicks "Show Profile" on your website (Frontend)
// Frontend says to Backend: "Get user info for John"
// Backend uses this dbConnection to ask the database: "SELECT * FROM users WHERE name='John'"
// Database sends data back to Backend
// Backend sends data to Frontend
// Frontend displays John's profile on screen!

// The database connection is like the backend's phone line to the database - the frontend never gets to call directly!RetryClaude can make mistakes. Please double-check responses. Sonnet 4.5