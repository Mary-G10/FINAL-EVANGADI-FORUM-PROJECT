import React, { useState, useContext } from "react";
// useState for managing component state and useContext for accessing shared application context.
import { Link, useNavigate } from "react-router-dom";
import axios from "../../axiosConfig";
import { AppState } from "../../App";
// Imports the application-wide context (AppState) that provides shared state across components.
import "./Login.css";

const Login = ({ setIsLoggedIn }) => {
  const navigate = useNavigate();
  const { setuser } = useContext(AppState);
  // Extracts the setuser function from the application context to update the global user state.
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    // Initializes state for form data with empty email and password fields.
  });
  // the Login component as a functional component that receives setIsLoggedIn as a prop (function to update login status in parent component).
  const [error, setError] = useState("");
  // Creates state to store and display error messages to the user.
  const [loading, setLoading] = useState(false);
  // Creates state to track whether the login request is in progress (for showing loading indicators).

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  // Updates the form data by spreading existing values and updating only the changed field using computed property names.

  const handleSubmit = async (e) => {
    e.preventDefault();
    //  async function to handle form submission and prevents default form behavior (page reload).
    setError("");
    // Clears any existing error messages when user attempts a new login.

    // Validate fields are not empty
    if (!formData.email || !formData.password) {
      setError("Please provide both email and password");
      return;
    }

    // Checks if both fields have values; displays error and exits if either is empty.

    if (!formData.email.trim() || !formData.password.trim()) {
      setError("Email and password cannot be empty");
      return;
    }
    // Checks if fields contain only whitespace; displays error and exits if true.

    // Validate email contains .com
    if (!formData.email.toLowerCase().includes(".com")) {
      setError("Please enter a valid email address ending with .com");
      return;
    }

    setLoading(true);
    // Sets loading state to true to show loading indicator and disable the submit button.

    try {
      console.log("Attempting login with:", {
        email: formData.email,
        password: "***",
      });
      // Begins error handling block and logs login attempt (password hidden for security).

      // ✅ CLEAR ALL OLD DATA FIRST!
      localStorage.clear();

      // Step 1: Login and get token
      const loginResponse = await axios.post("/users/login", {
        email: formData.email.trim(),
        password: formData.password.trim(),
      });
      // Sends POST request to login endpoint with trimmed credentials, waits for response.

      console.log("Login response:", loginResponse.data);

      const token = loginResponse.data.token;
      localStorage.setItem("token", token);
      // Extracts authentication token from response and stores it in browser's localStorage for persistence.

      // Step 2: Fetch user data with the token
      const userResponse = await axios.get("/users/check", {
        headers: {
          Authorization: "Bearer " + token,
        },
      });
      // Makes GET request to fetch user details, including the token in the Authorization header

      console.log("User data from /users/check:", userResponse.data);

      // Step 3: Set user in context
      setuser(userResponse.data);

      // ✅ Store username and userid in localStorage
      localStorage.setItem("username", userResponse.data.username);
      localStorage.setItem("userid", userResponse.data.userid);

      setIsLoggedIn(true);
      // Updates the global user context with user data and sets login status to true.

      navigate("/");
      // Redirects user to the home page after successful login.
    } catch (err) {
      console.error("Login error:", err);
      console.error("Error response:", err.response?.data);

      setError(
        err.response?.data?.msg ||
          "Login failed. Please check your credentials."
      );

      // ✅ CLEAR STORAGE ON ERROR TOO
      localStorage.clear();
      // Removes any stored token in case of failed login.
    } finally {
      setLoading(false);
    }
  };
  // Resets loading state whether login succeeded or failed.

  return (
    <div className="auth-page">
      <div className="auth-container">
        {/* Left Side - Login Form */}
        <div className="auth-form-section">
          <div className="auth-form-card">
            <h2 className="form-heading">Login to your account</h2>
            {/* Displays the main heading. */}
            <p className="form-subheading">
              Don't have an account?{" "}
              <Link to="/register" className="toggle-link">
                Create a new account
              </Link>
              {/* Shows text with a link to registration page. */}
            </p>

            {error && <div className="error-message">{error}</div>}

            <form onSubmit={handleSubmit} className="auth-form">
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email address"
                className="form-input"
                required
              />
              {/* Email input field controlled by formData state, triggers handleChange on user input. */}
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Password"
                className="form-input"
                required
              />
              {/* Password input field controlled by formData state, triggers handleChange on user input. */}

              <button type="submit" className="submit-btn" disabled={loading}>
                {loading ? "Signing in..." : "Sign In"}
              </button>
            </form>
          </div>
        </div>

        {/* Right Side - About Section */}
        <div className="auth-about-section">
          <span className="about-label">About</span>
          <h1 className="about-title">Evangadi Networks</h1>

          <div className="about-text">
            <p>
              No matter what stage of life you are in, whether you're just
              starting elementary school or being promoted to CEO of a Fortune
              500 company, you have much to offer to those who are trying to
              follow in your footsteps.
            </p>

            <p>
              Whether you are willing to share your knowledge or you are just
              looking to meet mentors of your own, please start by joining the
              network here.
            </p>
          </div>
          {/* Displays two paragraphs explaining the platform's purpose. */}
          <button className="how-it-works-btn">HOW IT WORKS</button>

          <div className="decoration-circle"></div>
        </div>
      </div>
    </div>
  );
};

export default Login;

// import React, { useState, useContext } from "react";
// // useState for managing component state and useContext for accessing shared application context.
// import { Link, useNavigate } from "react-router-dom";
// import axios from "../../axiosConfig";
// import { AppState } from "../../App";
// // Imports the application-wide context (AppState) that provides shared state across components.
// import "./Login.css";

// const Login = ({ setIsLoggedIn }) => {
//   const navigate = useNavigate();
//   const { setuser } = useContext(AppState);
//   // Extracts the setuser function from the application context to update the global user state.
//   const [formData, setFormData] = useState({
//     email: "",
//     password: "",
//     // Initializes state for form data with empty email and password fields.
//   });
//   // the Login component as a functional component that receives setIsLoggedIn as a prop (function to update login status in parent component).
//   const [error, setError] = useState("");
//   // Creates state to store and display error messages to the user.
//   const [loading, setLoading] = useState(false);
//   // Creates state to track whether the login request is in progress (for showing loading indicators).

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };
//   // Updates the form data by spreading existing values and updating only the changed field using computed property names.

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     //  async function to handle form submission and prevents default form behavior (page reload).
//     setError("");
//     // Clears any existing error messages when user attempts a new login.

//     // Validate fields are not empty
//     if (!formData.email || !formData.password) {
//       setError("Please provide both email and password");
//       return;
//     }

//     // Checks if both fields have values; displays error and exits if either is empty.

//     if (!formData.email.trim() || !formData.password.trim()) {
//       setError("Email and password cannot be empty");
//       return;
//     }
//     // Checks if fields contain only whitespace; displays error and exits if true.

//     // Validate email contains .com
//     if (!formData.email.toLowerCase().includes(".com")) {
//       setError("Please enter a valid email address ending with .com");
//       return;
//     }

//     setLoading(true);
//     // Sets loading state to true to show loading indicator and disable the submit button.

//     try {
//       console.log("Attempting login with:", {
//         email: formData.email,
//         password: "***",
//       });
//       // Begins error handling block and logs login attempt (password hidden for security).

//       // Step 1: Login and get token
//       const loginResponse = await axios.post("/users/login", {
//         email: formData.email.trim(),
//         password: formData.password.trim(),
//       });
//       // Sends POST request to login endpoint with trimmed credentials, waits for response.

//       console.log("Login response:", loginResponse.data);

//       const token = loginResponse.data.token;
//       localStorage.setItem("token", token);
//       // Extracts authentication token from response and stores it in browser's localStorage for persistence.

//       // Step 2: Fetch user data with the token
//       const userResponse = await axios.get("/users/check", {
//         headers: {
//           Authorization: "Bearer " + token,
//         },
//       });
//       // Makes GET request to fetch user details, including the token in the Authorization header

//       console.log("User data:", userResponse.data);

//       // Step 3: Set user in context
//       setuser(userResponse.data);
//       setIsLoggedIn(true);
//       // Updates the global user context with user data and sets login status to true.

//       navigate("/");
//       // Redirects user to the home page after successful login.
//     } catch (err) {
//       console.error("Login error:", err);
//       console.error("Error response:", err.response?.data);

//       setError(
//         err.response?.data?.msg ||
//           "Login failed. Please check your credentials."
//       );
//       localStorage.removeItem("token");
//       // Removes any stored token in case of failed login.
//     } finally {
//       setLoading(false);
//     }
//   };
//   // Resets loading state whether login succeeded or failed.

//   return (
//     <div className="auth-page">
//       <div className="auth-container">
//         {/* Left Side - Login Form */}
//         <div className="auth-form-section">
//           <div className="auth-form-card">
//             <h2 className="form-heading">Login to your account</h2>
//             {/* Displays the main heading. */}
//             <p className="form-subheading">
//               Don't have an account?{" "}
//               <Link to="/register" className="toggle-link">
//                 Create a new account
//               </Link>
//               {/* Shows text with a link to registration page. */}
//             </p>

//             {error && <div className="error-message">{error}</div>}

//             <form onSubmit={handleSubmit} className="auth-form">
//               <input
//                 type="email"
//                 name="email"
//                 value={formData.email}
//                 onChange={handleChange}
//                 placeholder="Email address"
//                 className="form-input"
//                 required
//               />
//               {/* Email input field controlled by formData state, triggers handleChange on user input. */}
//               <input
//                 type="password"
//                 name="password"
//                 value={formData.password}
//                 onChange={handleChange}
//                 placeholder="Password"
//                 className="form-input"
//                 required
//               />
//               {/* Password input field controlled by formData state, triggers handleChange on user input. */}

//               <button type="submit" className="submit-btn" disabled={loading}>
//                 {loading ? "Signing in..." : "Sign In"}
//               </button>
//             </form>
//           </div>
//         </div>

//         {/* Right Side - About Section */}
//         <div className="auth-about-section">
//           <span className="about-label">About</span>
//           <h1 className="about-title">Evangadi Networks</h1>

//           <div className="about-text">
//             <p>
//               No matter what stage of life you are in, whether you're just
//               starting elementary school or being promoted to CEO of a Fortune
//               500 company, you have much to offer to those who are trying to
//               follow in your footsteps.
//             </p>

//             <p>
//               Whether you are willing to share your knowledge or you are just
//               looking to meet mentors of your own, please start by joining the
//               network here.
//             </p>
//           </div>
//           {/* Displays two paragraphs explaining the platform's purpose. */}
//           <button className="how-it-works-btn">HOW IT WORKS</button>

//           <div className="decoration-circle"></div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;

// Summary
// This is a React Login Component for the Evangadi Networks platform that implements a two-step authentication flow. The component features a split-screen layout with the login form on the left and company information on the right.
// Key Functionality:

// Form Management: Uses controlled inputs with React state to manage email and password fields
// Validation: Checks for empty or whitespace-only inputs before submission
// Two-Step Authentication:

// First makes a POST request to /users/login to get an authentication token
// Then makes a GET request to /users/check to fetch user details

// State Management: Updates both local loading/error states and global application state (user context and login status)
// Token Persistence: Stores JWT token in localStorage for session persistence
// Error Handling: Displays server errors or generic error messages to users
// Navigation: Redirects to home page on successful login, provides link to registration page

// Technical Features:

// Uses React Hooks (useState, useContext) for state management
// Implements async/await for API calls with proper error handling
// Uses React Router for navigation
// Employs controlled components for form inputs
// Includes loading states to improve user experience
// Uses axios for HTTP requests with custom configuration
// RetryClaude can make mistakes. Please double-check responses.
