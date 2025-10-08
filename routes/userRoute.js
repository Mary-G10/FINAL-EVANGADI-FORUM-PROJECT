
const express = require("express");
// Imports the Express framework into this file. Express is a web application framework for Node.js used to build APIs and web applications.
const router = express.Router();
// express.Router() is a mini Express application that can handle routes independently.
// user controllers
const { register, login, checkUser } = require("../controller/userController");
// Imports three controller functions from the userController.js file located in the parent directory's controller folder


// authentication middleware
const authMiddleware = require("../middleware/authMiddleware");
// Middleware functions execute between receiving a request and sending a response, used for verifying user authentication.

// register route
router.post("/register", register);
// When a POST request is made to this route, the register controller function will execute to handle user registration.

// login user
router.post("/login", login);
// when a POST request is made to this route, the login controller function executes to authenticate users and handle login.


// check user
router.get("/check",authMiddleware,checkUser); 
// The authMiddleware runs first to verify authentication, and if successful, the checkUser controller function executes to return user information.
module.exports = router;


// summary
// POST /register - Handles new user registration
// POST /login - Handles user authentication/login
// GET /check - Verifies and returns current user information (protected by authentication middleware)