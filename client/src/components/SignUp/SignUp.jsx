import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "../../axiosConfig";
import { AppState } from "../../App";
import "./SignUp.css";

const SignUp = () => {
  const navigate = useNavigate();
  const { setuser } = useContext(AppState);
  const [formData, setFormData] = useState({
    username: "",
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });
  // Creates state to store all form field values, initialized as empty strings
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  // error: stores error messages to display to the user
  // loading: tracks whether the form submission is in progress

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  // Updates the form data when user types in any input field
  // Uses spread operator to keep existing values and only update the changed field
  // [e.target.name] dynamically targets the specific field being edited

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    // Prevents default form submission behavior (page reload)

    // Validate email contains .com
    if (!formData.email.toLowerCase().includes(".com")) {
      setError("Please enter a valid email address ending with .com");
      setLoading(false);
      return;
    }

    try {
      // ✅ CLEAR ALL OLD DATA FIRST!
      localStorage.clear();

      // Step 1: Register and get token
      const signupResponse = await axios.post("/users/register", {
        username: formData.username,
        firstname: formData.firstName,
        lastname: formData.lastName,
        email: formData.email,
        password: formData.password,
      });
      // Sends POST request to registration endpoint with user data
      // Note: property names are transformed (firstName → firstname, lastName → lastname)

      console.log("Signup response:", signupResponse.data);

      // Check if backend returns a token after registration
      if (signupResponse.data.token) {
        // If token is returned, log the user in automatically
        const token = signupResponse.data.token;
        localStorage.setItem("token", token);

        // Step 2: Fetch user data with the NEW token
        const userResponse = await axios.get("/users/check", {
          headers: {
            Authorization: "Bearer " + token,
          },
        });

        console.log("User data from /users/check:", userResponse.data);

        // Step 3: Set user in context
        setuser(userResponse.data);

        // ✅ Store username and userid in localStorage
        localStorage.setItem("username", userResponse.data.username);
        localStorage.setItem("userid", userResponse.data.userid);

        // Navigate to home page (user is now logged in)
        navigate("/");
      } else {
        // If no token returned, redirect to login page
        navigate("/login");
      }
    } catch (err) {
      console.error("Signup error:", err);
      setError(
        err.response?.data?.msg || "Registration failed. Please try again."
      );
      // displays server error message or default fallback message

      // ✅ CLEAR STORAGE ON ERROR TOO
      localStorage.clear();
    } finally {
      setLoading(false);
      // Always sets loading back to false, regardless of success or failure
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        {/* Left Side - SignUp Form */}
        <div className="auth-form-section">
          <div className="auth-form-card">
            <h2 className="form-heading">Join the network</h2>

            <p className="form-subheading">
              Already have an account?{" "}
              <Link to="/login" className="toggle-link">
                Sign in
              </Link>
              {/* Provides link for existing users to go to login page */}
            </p>

            {error && <div className="error-message">{error}</div>}

            <form onSubmit={handleSubmit} className="auth-form">
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Username"
                className="form-input"
                required
              />
              <div className="name-row">
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="First name"
                  className="form-input"
                  required
                />
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Last name"
                  className="form-input"
                  required
                />
              </div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email address"
                className="form-input"
                required
              />
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Password"
                className="form-input"
                required
              />
              {/* All inputs have:

Controlled values (from formData state),onChange handlers (calling
handleChange),Required attribute for validation,Appropriate type attributes */}
              <p className="terms-text">
                I agree to the{" "}
                <Link to="/terms" className="link">
                  privacy policy
                </Link>{" "}
                and{" "}
                <Link to="/terms" className="link">
                  terms of service
                </Link>
                .
              </p>
              <button type="submit" className="submit-btn" disabled={loading}>
                {loading ? "Creating account..." : "Agree and Join"}
              </button>
              {/* Shows different text based on loading state Disables button during
              submission to prevent duplicate requests */}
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

          <button className="how-it-works-btn">HOW IT WORKS</button>

          <div className="decoration-circle"></div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;

// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import axios from "../../axiosConfig";
// import "./SignUp.css";

// const SignUp = () => {
//   const navigate = useNavigate();
//   const [formData, setFormData] = useState({
//     username: "",
//     firstName: "",
//     lastName: "",
//     email: "",
//     password: "",
//   });
//   // Creates state to store all form field values, initialized as empty strings
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);
// // error: stores error messages to display to the user
// // loading: tracks whether the form submission is in progress

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };
//   // Updates the form data when user types in any input field
// // Uses spread operator to keep existing values and only update the changed field
// // [e.target.name] dynamically targets the specific field being edited

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);
//     // Prevents default form submission behavior (page reload)

//     // Validate email contains .com
//     if (!formData.email.toLowerCase().includes(".com")) {
//       setError("Please enter a valid email address ending with .com");
//       return;
//     }
//     try {
//       await axios.post("/users/register", {
//         username: formData.username,
//         firstname: formData.firstName,
//         lastname: formData.lastName,
//         email: formData.email,
//         password: formData.password,
//       });
//       // Sends POST request to registration endpoint with user data
//       // Note: property names are transformed (firstName → firstname, lastName → lastname)

//       navigate("/login");
//       // On successful registration, redirects user to login page
//     } catch (err) {
//       setError(
//         err.response?.data?.msg || "Registration failed. Please try again."
//       );
//       // displays server error message or default fallback message
//     } finally {
//       setLoading(false);
//       // Always sets loading back to false, regardless of success or failure
//     }
//   };

//   return (
//     <div className="auth-page">
//       <div className="auth-container">
//         {/* Left Side - SignUp Form */}
//         <div className="auth-form-section">
//           <div className="auth-form-card">
//             <h2 className="form-heading">Join the network</h2>

//             <p className="form-subheading">
//               Already have an account?{" "}
//               <Link to="/login" className="toggle-link">
//                 Sign in
//               </Link>
//               {/* Provides link for existing users to go to login page */}
//             </p>

//             {error && <div className="error-message">{error}</div>}

//             <form onSubmit={handleSubmit} className="auth-form">
//               <input
//                 type="text"
//                 name="username"
//                 value={formData.username}
//                 onChange={handleChange}
//                 placeholder="Username"
//                 className="form-input"
//                 required
//               />
//               <div className="name-row">
//                 <input
//                   type="text"
//                   name="firstName"
//                   value={formData.firstName}
//                   onChange={handleChange}
//                   placeholder="First name"
//                   className="form-input"
//                   required
//                 />
//                 <input
//                   type="text"
//                   name="lastName"
//                   value={formData.lastName}
//                   onChange={handleChange}
//                   placeholder="Last name"
//                   className="form-input"
//                   required
//                 />
//               </div>
//               <input
//                 type="email"
//                 name="email"
//                 value={formData.email}
//                 onChange={handleChange}
//                 placeholder="Email address"
//                 className="form-input"
//                 required
//               />
//               <input
//                 type="password"
//                 name="password"
//                 value={formData.password}
//                 onChange={handleChange}
//                 placeholder="Password"
//                 className="form-input"
//                 required
//               />
//               {/* All inputs have:

// Controlled values (from formData state),onChange handlers (calling
// handleChange),Required attribute for validation,Appropriate type attributes */}
//               <p className="terms-text">
//                 I agree to the{" "}
//                 <Link to="/terms" className="link">
//                   privacy policy
//                 </Link>{" "}
//                 and{" "}
//                 <Link to="/terms" className="link">
//                   terms of service
//                 </Link>
//                 .
//               </p>
//               <button type="submit" className="submit-btn" disabled={loading}>
//                 {loading ? "Creating account..." : "Agree and Join"}
//               </button>
//               {/* Shows different text based on loading state Disables button during
//               submission to prevent duplicate requests */}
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

//           <button className="how-it-works-btn">HOW IT WORKS</button>

//           <div className="decoration-circle"></div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SignUp;

// Summary
// This SignUp component is a complete user registration page for Evangadi Networks, a mentorship/networking platform. It features a split-screen layout with a registration form on the left and informational content on the right.
// Key Features:

// Form validation: All fields are required, with appropriate input types
// Error handling: Displays server-side or generic error messages
// Loading states: Prevents duplicate submissions and shows feedback during API calls
// Navigation: Links to login page and programmatic redirect after successful registration
// Responsive design: Uses CSS classes for styling (external stylesheet)
// API integration: Sends registration data to backend endpoint /users/register

// User Flow:

// User fills out username, name, email, and password
// Clicks "Agree and Join" button
// Form submits data to backend API
// On success: redirected to login page
// On error: error message displayed, user can retry

// The component follows React best practices with controlled inputs, proper state management, and clean error handling patterns.
