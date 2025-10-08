const express = require("express");
// To declares variable name storing the express framework for building webservers.
const dbConnection = require("../db/dbConfig");
//  Variable holding database connection configuration
const bcrypt = require("bcrypt");
// bcrypt: Library for hashing/encrypting passwords securely
const { StatusCodes } = require("http-status-codes");
// http-status-codes: Library providing standard HTTP status code constants (200, 404, 500, etc.)
const jwt = require("jsonwebtoken");
// JSON Web Token library for creating secure authentication tokens
async function register(req, res) {
  const { username, firstname, lastname, email, password } = req.body;
  // Creates an asynchronous function that handles user registration(can use await)
  // req: Request object containing data sent from client
  // res: Response object used to send data back to client
  // Extracts user information from the request body (the data the user sent)each variabbel(username..)gets the value from req.body
  if (!email || !password || !firstname || !lastname || !username) {
    return res.status(StatusCodes.BAD_REQUEST).json({
      msg: "please provide all required fields",
    });
    //  checks if email is falsy (undefined, null, empty string)
  }
  // Checks if any field is missing
  try {
    const [user] = await dbConnection.query(
      "SELECT username, userid FROM users WHERE username = ? OR email = ?",
      [username, email]
    );
    // sql command to retrive data columns to retrive from user table,?(placeholder para) to prevent sql injection or if either condition is true, array of values the replace the placeholder(?)
    if (user.length > 0) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        msg: "user already existed",
      });
    }
    // num of rows returned from database >0 means user exists

    if (password.length < 8) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        msg: "password must be at least 8 characters",
      });
    }
    // Checks if password is at least 8 characters long
    // encrypt the password
    const salt = await bcrypt.genSalt(10);
    // salt: Random data added to password before hashing
    // bcrypt.genSalt(10): Generates salt with complexity factor 10 (higher = more secure but slower)
    const hashedPassword = await bcrypt.hash(password, salt);
    // Encrypts the  orginal password for security, make random data to make hash unique

    // hashedPassword = the encrypted version of the password (can't be reversed)

    await dbConnection.query(
      "INSERT INTO users (username, firstname, lastname, email, password) VALUES(?, ?, ?, ?, ?)",
      [username, firstname, lastname, email, hashedPassword]
    );
    // to add new row, user(table name) coloumn name(usename..) array provides the actual values in order

    return res.status(StatusCodes.CREATED).json({
      msg: "user registered successfully",
    });
  } catch (error) {
    console.log(error.message);
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      msg: "something went wrong, try again later!",
    });
  }
}

async function login(req, res) {
  const { email, password } = req.body;
  // Extracts only email and password from request
  if (!email || !password) {
    return res
      .status(StatusCodes.BAD_REQUEST)
      .json({ msg: "please enter all required fields" });
  }
  try {
    const [user] = await dbConnection.query(
      "SELECT username, userid,  password FROM users WHERE email = ?",
      [email]
    );

    // retrieves user data including hased password and finds user by email only
    if (user.length === 0) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        msg: "invalid credentials",
      });
    }
    // If no user found with this email, send error invalid cred
    // compare password
    const isMatch = await bcrypt.compare(password, user[0].password);
    // Compares the password they entered with the encrypted password in database
    // Returns true if they match, false if they don't
    if (!isMatch) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        msg: "invalid credentials",
      });
    }
    // isMatch: Boolean variable (true/false)
    //     bcrypt.compare(): Compares plain password with hashed password
    // user[0].password: First user's password from database results
    const token = jwt.sign(
      // Creates a new JWT token
      {
        userid: user[0].userid,
        username: user[0].username,
      },
      process.env.JWT_SECRET || "secret",
      { expiresIn: "1d" }
    );
    // Creates a JWT token (like a temporary ID card)
    // Contains user's ID and username envir variable containg secret key if env variabel doesn't exist "secret": Fallback default secret (not secure for production)
    // token Expires in 1 day
    return res.status(StatusCodes.OK).json({
      msg: "login successful",
      token: token,
      user: {
        userid: user[0].userid,
        username: user[0].username,
        email: user[0].email,
      },
    });
    //  Sends back success message with:
  } catch (error) {
    console.log(error.message);
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      msg: "something went wrong, try again later!",
    });
  }
}

async function checkUser(req, res) {
  const username = req.user.username;
  const userid = req.user.userid;
  res.status(StatusCodes.OK).json({
    msg: "Valid user",
    username,
    userid,
  });
  //  Confirms the user is valid and sends back their info
}

module.exports = { register, login, checkUser };

// This code handles complete user authentication: registration with password hashing, login with token generation, and user verification!
