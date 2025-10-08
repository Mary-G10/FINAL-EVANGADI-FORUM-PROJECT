import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Header.css";
import logo from "../../assets/logo.png";

const Header = ({ isLoggedIn, setIsLoggedIn }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    // Removes the authentication token from the browser's localStorage, effectively clearing the user's stored credentials.
    setIsLoggedIn(false);
    // Updates the login state to false, which will trigger the component to re-render and show the "SIGN IN" button instead of "LOG OUT".
    navigate("/login");
    // Redirects the user to the login page after they've logged out.
  };

  return (
    <header className="header">
      <div className="header-container">
        {/* Logo */}

        <Link to="/" className="header-logo">
          <img src={logo} alt="Evangadi Logo" className="logo-image" />
        </Link>

        {/* Navigation */}
        <nav className="header-nav">
          <Link to="/" className="nav-link">
            Home
          </Link>
          <Link to="/about" className="nav-link">
            How it works
          </Link>

          {isLoggedIn ? (
            // Begins a conditional (ternary) operator that checks if the user is logged in.
            <button onClick={handleLogout} className="nav-button logout-btn">
              LOG OUT
            </button>
          ) : (
            // If logged in is true, displays a logout button that calls handleLogout when clicked.
            // The "else" part of the ternary operator.
            <Link to="/login" className="nav-button signin-btn">
              SIGN IN
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;

// Summary
// This is a Header component for a React application using React Router. It displays a navigation bar with a logo, navigation links (Home, How it works), and a conditional authentication button. The component receives isLoggedIn and setIsLoggedIn as props to manage authentication state.
// Key features:

// Logo: Clickable image that navigates to the home page
// Navigation links: Home and How it works pages
// Conditional rendering: Shows either a "LOG OUT" button (when logged in) or "SIGN IN" link (when logged out)
// Logout functionality: Removes the authentication token from localStorage, updates the login state, and redirects to the login page

// The component uses React Router's Link for client-side navigation and useNavigate for programmatic routing, creating a smooth user experience without full page reloads.RetryClaude can make mistakes. Please double-check responses.
