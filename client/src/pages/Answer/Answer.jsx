import React, { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
// Imports React Router hooks: useParams to get URL parameters and useNavigate for programmatic navigation
import { FaUser, FaArrowLeft } from "react-icons/fa";
import axios from "../../axiosConfig";
import { AppState } from "../../App";
import "./Answer.css";

const Answer = () => {
  const { questionid } = useParams();
  // Extracts the questionid parameter from the URL
  const { user } = useContext(AppState);
  // Gets the current user information from global context
  const navigate = useNavigate();
  // Creates a navigation function to redirect users

  const [question, setQuestion] = useState(null);
  // question: stores the question details
  const [answers, setAnswers] = useState([]);
  // answers: array of all answers
  const [newAnswer, setNewAnswer] = useState("");
  // newAnswer: text for the new answer being written
  const [loading, setLoading] = useState(true);
  // loading: loading state for initial data fetch
  const [submitting, setSubmitting] = useState(false);
  // submitting: loading state for submitting a new answer
  const [error, setError] = useState("");
  // error: error messages
  const [successMsg, setSuccessMsg] = useState("");
  // successMsg: success feedback messages

  useEffect(() => {
    fetchQuestionAndAnswers();
  }, [questionid]);
  // Runs fetchQuestionAndAnswers when component mounts or when questionid changes

  const fetchQuestionAndAnswers = async () => {
    try {
      setLoading(true);
      // Defines async function to fetch question and answers data
      // Sets loading state to true while fetching data

      // Fetch question details
      const questionResponse = await axios.get(`/questions/${questionid}`);
      setQuestion(questionResponse.data.question);
      // Fetches question details from API and stores in state

      // Fetch answers for this question
      const answersResponse = await axios.get(`/answers/${questionid}`);
      setAnswers(answersResponse.data.answers || []);
      // Fetches all answers for this question, defaults to empty array if none exist
      setError("");
      // Clears any previous error messages
    } catch (err) {
      console.error("Error fetching data:", err);
      setError("Failed to load question details");
    } finally {
      setLoading(false);
    }
    // Always sets loading to false after fetch attempt completes
  };

  const handleSubmitAnswer = async (e) => {
    e.preventDefault();
    // Defines form submission handler and prevents default form behavior
    if (!newAnswer.trim()) {
      setError("Please write an answer");
      return;
    }

    // Validates that answer isn't empty or just whitespace
    try {
      setSubmitting(true);
      setError("");
      // Sets submitting state and clears previous errors
      const token = localStorage.getItem("token");
      await axios.post(
        "/answers",
        //
        {
          answer: newAnswer,
          question_id: questionid,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      // Gets authentication token from localStorage and sends POST request to create new answer
      setSuccessMsg("Answer posted successfully!");
      setNewAnswer("");

      // Refresh answers
      setTimeout(() => {
        fetchQuestionAndAnswers();
        setSuccessMsg("");
        // Shows success message and clears the textarea
      }, 1500);
      // After 1.5 seconds, refreshes the answers list and clears success message
    } catch (err) {
      console.error("Error posting answer:", err);
      setError(err.response?.data?.msg || "Failed to post answer");
    } finally {
      setSubmitting(false);
    }
  };
  // Always sets submitting back to false after attempt completes
  if (loading) {
    return (
      <div className="answer-container">
        <div className="loading">Loading question...</div>
      </div>
    );
  }

  if (error && !question) {
    return (
      <div className="answer-container">
        <div className="error-message">{error}</div>
        <button onClick={() => navigate("/")} className="back-btn">
          Back to Home
        </button>
      </div>
    );
  }

// If there's an error and no question loaded, shows error with back button
  return (
    <div className="answer-container">
      {/* Back Button */}
      <button onClick={() => navigate("/")} className="back-button">
        <FaArrowLeft /> Back to Questions
      </button>

      {/* Question Section */}
      <div className="question-section">
        <h1 className="page-title">Question</h1>

        <div className="question-detail-card">
          <div className="question-header">
            <div className="question-user-info">
              <div className="user-avatar">
                <FaUser />
              </div>
              <span className="username">{question?.username}</span>
            </div>
          </div>

          <h2 className="question-title">{question?.title}</h2>
          <p className="question-description">{question?.description}</p>

          {question?.tag && (
            <span className="question-tag">{question.tag}</span>
          )}
        </div>
      </div>

      {/* Answers Section */}
      <div className="answers-section">
        <h2 className="section-title">
          Answers From The Community ({answers.length})
        </h2>

        {answers.length === 0 ? (
          <p className="no-answers">
            No answers yet. Be the first to answer this question!
          </p>
        ) : (
          <div className="answers-list">
            {answers.map((answer) => (
              <div key={answer.answerid} className="answer-card">
                <div className="answer-user-info">
                  <div className="user-avatar">
                    <FaUser />
                  </div>
                  <span className="username">{answer.username}</span>
                </div>
                <p className="answer-text">{answer.answer}</p>
              </div>
            ))}
          </div>
          // )}

          // Maps through answers array and displays each answer with author info
        )}
      </div>

      {/* Answer Form Section */}
      <div className="answer-form-section">
        <h2 className="section-title">Your Answer</h2>

        {error && <div className="error-message">{error}</div>}
        {successMsg && <div className="success-message">{successMsg}</div>}

        <form onSubmit={handleSubmitAnswer} className="answer-form">
          <textarea
            value={newAnswer}
            onChange={(e) => setNewAnswer(e.target.value)}
            placeholder="Write your answer here..."
            className="answer-textarea"
            rows="6"
            disabled={submitting}
          />
          {/* Controlled textarea for writing new answer, disabled during submission */}
          <button
            type="submit"
            className="submit-answer-btn"
            disabled={submitting}
          >
            {submitting ? "Posting..." : "Post Answer"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Answer;


// Summary
// This is a Question and Answer Detail Page Component for a Q&A platform (similar to Stack Overflow).
// Key Features:

// Displays a single question with its title, description, author, and optional tag
// Shows all answers posted by the community for that question
// Allows users to post new answers through a form with validation
// Real-time feedback with loading states, error messages, and success notifications
// Navigation back to the home page

// Data Flow:

// Component extracts question ID from URL
// Fetches question details and existing answers from API on mount
// Users can write and submit new answers (requires authentication token)
// After successful submission, the answers list automatically refreshes
// All state changes trigger appropriate UI updates

// User Experience:

// Shows loading state while fetching data
// Validates answer input before submission
// Prevents duplicate submissions with disabled states
// Provides clear feedback for success/error scenarios
// Smooth navigation between pages

