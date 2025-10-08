import React, { useState, useEffect, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUser, FaChevronRight, FaSearch } from "react-icons/fa";
import axios from "../../axiosConfig"; 
import { AppState } from "../../App"; 
import "./Home.css";

const Home = () => {
  const { user } = useContext(AppState);
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  // Initializes state for storing the array of questions fetched from the API
  const [loading, setLoading] = useState(true);
  // Initializes loading state to track whether data is being fetched.
  const [error, setError] = useState("");
  // Initializes error state to store error messages.
  const [searchTerm, setSearchTerm] = useState("");
  // Initializes state for the search input field.

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const questionsPerPage = 5;

  //Sets up pagination with currentPage starting at 1 and showing 5 questions per page.

  useEffect(() => {
    fetchQuestions();
  }, []);
  // Runs once when component mounts (empty dependency array) to fetch initial questions data.

  const fetchQuestions = async () => {
    try {
      setLoading(true);
      // Defines async function to fetch questions and sets loading to true.
      const response = await axios.get("/questions");
      // Makes GET request to the /questions endpoint.
      setQuestions(response.data.questions || []);
      setError("");
      // Updates questions state with fetched data (or empty array if none) and clears any errors.
    } catch (err) {
      console.error("Error fetching questions:", err);
      setError("Failed to load questions. Please try again later.");
      // Catches errors, logs them, and sets an error message.
    } finally {
      setLoading(false);
    }
  };
  // Always sets loading to false after the request completes.

  const handleAskQuestion = () => {
    navigate("/questions/ask");
  };
  // Navigates to the ask question page.

  const handleQuestionClick = (questionid) => {
    navigate(`/questions/${questionid}`);
  };
  // Navigates to a specific question's detail page using its ID.

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1); // Reset to first page when searching
  };
  // Updates search term from input field and resets pagination to page 1 when searching.

  const filteredQuestions = questions.filter(
    (question) =>
      question.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      question.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      question.username.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Filters questions based on search term, checking if it appears in title, description, or username (case-insensitive).

  // Pagination calculations
  const indexOfLastQuestion = currentPage * questionsPerPage;
  const indexOfFirstQuestion = indexOfLastQuestion - questionsPerPage;
  // Calculates the array indices for the current page's questions
  const currentQuestions = filteredQuestions.slice(
    indexOfFirstQuestion,
    indexOfLastQuestion
  );
  // Extracts only the questions for the current page.
  const totalPages = Math.ceil(filteredQuestions.length / questionsPerPage);
  // Calculates total number of pages needed.

  // Pagination handlers
  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };
  // Moves to next page if not already on last page, and smoothly scrolls to top.

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };
  // Moves to previous page if not already on first page, and scrolls to top.

  const goToPage = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  // Jumps to a specific page number and scrolls to top.

  const getInitials = (username) => {
    if (!username) return "U";
    const names = username.split(" ");
    if (names.length >= 2) {
      return (
        names[0].charAt(0).toUpperCase() + names[1].charAt(0).toUpperCase()
      );
    }
    return username.charAt(0).toUpperCase();
  };
  // Generates user initials: returns "U" for empty usernames, first two initials for names with spaces, or just the first letter otherwise.
  if (loading) {
    return (
      <div className="home-container">
        <div className="loading">Loading questions...</div>
      </div>
    );
  }
  // Shows loading message while data is being fetched.
  return (
    <div className="home-container">
      {/* Welcome Section */}
      <div className="welcome-section">
        <div className="welcome-content">
          <div className="welcome-text">
            <span className="welcome-label">Welcome:</span>
            <span className="username">{user?.username || "Guest"}</span>
          </div>
          {/* Displays welcome message with username from context (or "Guest" if not logged in). */}
          <button className="ask-question-btn" onClick={handleAskQuestion}>
            Ask Question
          </button>
        </div>
      </div>
      {/* Search Section */}
      <div className="search-section">
        <div className="search-container">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search questions..."
            value={searchTerm}
            onChange={handleSearch}
            className="search-input"
          />
        </div>
      </div>
      {/* Search bar with icon and input field that filters questions as user types. */}

      {/* Questions Section */}
      <div className="questions-section">
        {error && (
          <div className="error-message">
            <p>{error}</p>
            <button onClick={fetchQuestions} className="retry-btn">
              Try Again
            </button>
          </div>
        )}

        {!error && filteredQuestions.length === 0 && !loading && (
          <div className="no-questions">
            <p>No questions found.</p>
            <button onClick={handleAskQuestion} className="ask-question-btn">
              Be the first to ask a question!
            </button>
          </div>
        )}
        {/* Shows empty state with message and button if no questions exist (and no error or loading) */}

        {!error && filteredQuestions.length > 0 && (
          <>
            <div className="questions-list">
              {currentQuestions.map((question) => (
                <div
                  key={question.questionid}
                  className="question-item"
                  onClick={() => handleQuestionClick(question.questionid)}
                >
                  {/* Maps through current page's questions, making each clickable to view details. */}
                  <div className="question-user">
                    <div className="user-avatar">
                      <FaUser />
                    </div>
                    <div className="user-info">
                      <span className="username">{question.username}</span>
                    </div>
                  </div>
                  {/* Displays user avatar icon and username. */}
                  <div className="question-content">
                    <h3 className="question-title">{question.title}</h3>
                    <p className="question-description">
                      {question.description.length > 100
                        ? `${question.description.substring(0, 100)}...`
                        : question.description}
                    </p>
                    {/* Shows question title and truncated description (first 100 characters if longer). */}
                    {question.tag && (
                      <span className="question-tag">{question.tag}</span>
                    )}
                  </div>
                  {/* Displays question tag if it exists. */}

                  <div className="question-arrow">
                    <FaChevronRight />
                  </div>
                </div>
              ))}
            </div>
            {/* Shows right arrow icon as visual indicator for clickability. */}
            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="pagination">
                <div className="pagination-info">
                  <span className="page-numbers">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                      (pageNum) => (
                        <button
                          key={pageNum}
                          onClick={() => goToPage(pageNum)}
                          className={`page-number ${
                            currentPage === pageNum ? "active" : ""
                          }`}
                        >
                          {pageNum}
                        </button>
                      )
                    )}
                  </span>
                  {/* Creates numbered page buttons (1, 2, 3, etc.) with active styling for current page. */}
                  <span className="page-text">
                    Page {currentPage} of {totalPages}
                  </span>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Home;




// User Welcome: Displays logged-in username or "Guest"
// Question Fetching: Loads questions from API on mount using axios
// Search Functionality: Real-time filtering of questions by title, description, or username
// Pagination: Shows 5 questions per page with page navigation controls
// Navigation: Links to ask new questions or view specific question details
// State Management: Handles loading, error, and empty states gracefully
// Responsive UI: Shows appropriate messages for loading, errors, and empty results

// User Flow:

// Component loads and fetches all questions from backend
// User sees welcome message and search bar
// User can search questions or browse paginated results
// Clicking any question navigates to its detail page
// User can click "Ask Question" button to create new questions

// The component demonstrates modern React patterns including hooks, context API, async data fetching, controlled inputs, and conditional rendering.
