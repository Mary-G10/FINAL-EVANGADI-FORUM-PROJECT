// App.js - Complete with Route Protection
import { Route, Routes, useNavigate, useLocation } from "react-router-dom";
// Imports routing components from React Router for navigation and URL management
import { useEffect, useState, createContext } from "react";
// useEffect for side effects, useState for state management, createContext for global state
import axios from "./axiosConfig";
// Imports pre-configured axios instance for API calls

// layout components that appear on all pages
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";

// page components for the application
import Home from "./pages/Home/Home";
import Question from "./pages/Question/Question"; // Ask Question page
import Answer from "./pages/Answer/Answer"; // Question Detail with Answers page

// auth and informational components
import Login from "./components/Login/Login";
import SignUp from "./components/SignUp/SignUp";
import About from "./components/About/About";

export const AppState = createContext();
//  React Context to share user state across the entire application
function App() {
  const [user, setuser] = useState({});
  // State to store current user information (empty object initially)
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  // State to track if user is authenticated
  const [loading, setLoading] = useState(true);
  // State to show loading screen while checking authentication
  const navigate = useNavigate();
  const location = useLocation();
  // Hooks to programmatically navigate and get current URL location

  // Check authentication on mount
  useEffect(() => {
    checkAuth();
  }, []);
  // Runs once when component mounts to verify if user is logged in

  // Also check auth when location changes (for real-time protection)
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token && !isLoggedIn && !loading) {
      checkAuth();
    }
  }, [location.pathname]);
  // Monitors URL changes If token exists but user appears logged out, re-checks authentication Provides real-time route protection

  const checkAuth = async () => {
    const token = localStorage.getItem("token");
    // Asynchronous function to verify user authentication Retrieves JWT token from browser's localStorage

    // If no token, user is not logged in
    if (!token) {
      setIsLoggedIn(false);
      setLoading(false);
      return;
    }
    // If no token exists, marks user as logged out and stops loading

    // Verify token with backend
    try {
      const { data } = await axios.get("/users/check", {
        headers: { Authorization: "Bearer " + token },
      });
      setuser(data);
      setIsLoggedIn(true);
      // Makes API call to backend to validate token Sends token in Authorization header If successful, stores user data and marks as logged in
    } catch (error) {
      console.log("Auth check failed:", error?.response);
      localStorage.removeItem("token");
      setIsLoggedIn(false);
      setuser({});
      // If token is invalid, removes it and logs user out
    } finally {
      setLoading(false);
    }
    // Always stops loading spinner regardless of success/failure
  };

  // Handle logout and login
  const handleSetIsLoggedIn = (loggedIn) => {
    if (!loggedIn) {
      localStorage.removeItem("token");
      setuser({});
      setIsLoggedIn(false);
      navigate("/login");
      // Handles logout: clears token, user data, and redirects to login
    } else {
      setIsLoggedIn(true);
      // Re-check auth after login to get user data
      // checkAuth();
    }
    // Handles login: marks as logged in and fetches user data
  };

  // Redirect logic after loading
  useEffect(() => {
    if (loading) return;
    // Only runs after initial auth check completes
    const publicPaths = ["/login", "/register", "/about"];
    const isPublicPath = publicPaths.includes(location.pathname);
    // Defines which routes don't require authentication

    // If not logged in and trying to access protected route, redirect to login
    if (!isLoggedIn && !isPublicPath) {
      navigate("/login", { replace: true });
    }
    //  Redirects unauthenticated users to login page

    // If logged in and trying to access login/register, redirect to home
    if (
      isLoggedIn &&
      (location.pathname === "/login" || location.pathname === "/register")
    ) {
      navigate("/", { replace: true });
    }
  }, [isLoggedIn, loading, location.pathname, navigate]);
  // Prevents logged-in users from accessing login/register pages
  // Uses replace: true to avoid cluttering browser history

  // Show loading state
  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }
  // Shows loading spinner while checking authentication

  // Wraps app in Context Provider to share user state globally
  return (
    <AppState.Provider value={{ user, setuser }}>
      <Header isLoggedIn={isLoggedIn} setIsLoggedIn={handleSetIsLoggedIn} />

      <Routes>
        {/* Public Routes  Accessible without authentication*/}
        <Route
          path="/login"
          element={<Login setIsLoggedIn={handleSetIsLoggedIn} />}
        />
        <Route path="/register" element={<SignUp />} />
        <Route path="/about" element={<About />} />

        {/* Protected Routes - Only accessible when logged in */}
        <Route path="/" element={<Home />} />
        <Route path="/questions/ask" element={<Question />} />
        <Route path="/questions/:questionid" element={<Answer />} />
      </Routes>

      <Footer />
    </AppState.Provider>
  );
}

export default App;

// Summary
// This is a route-protected React application for a Q&A platform with authentication:
// Key Features:

// Authentication System: Validates JWT tokens stored in localStorage with the backend
// Route Protection: Automatically redirects unauthenticated users to login and prevents logged-in users from accessing auth pages
// Global State Management: Uses React Context to share user data across components
// Real-time Protection: Checks authentication on both mount and route changes
// Loading State: Displays spinner during initial auth verification

// Route Structure:

// Public: /login, /register, /about
// Protected: / (home), /questions/ask, /questions/:questionid

// Security Flow:

// App loads → Checks for token
// Token found → Validates with backend API
// Valid token → User logged in, access granted
// Invalid/no token → Redirect to login
// Logged-in users trying to access /login → Redirect to home



