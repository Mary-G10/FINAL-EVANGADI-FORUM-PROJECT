import React, { useState, useContext } from "react";
// useState for managing component state and useContext for accessing shared application context.
import { useNavigate } from "react-router-dom";
import axios from "../../axiosConfig";
import { AppState } from "../../App";
import "./Question.css";

const Question = () => {
  const { user } = useContext(AppState);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    tag: "",
  });
  // Initializes state for form data with three empty fields: title, description, and tag.

  const [loading, setLoading] = useState(false);
  // Creates a loading state to track whether the form submission is in progress.
  const [error, setError] = useState("");
  // Creates an error state to store and display error messages.
  const [success, setSuccess] = useState("");
  // Creates a success state to store and display success messages after posting a question.
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  // Updates the form data by spreading the existing data and updating only the changed field using computed property names.

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Defines an async function to handle form submission and prevents the default browser form submission behavior.
    if (!formData.title.trim() || !formData.description.trim()) {
      setError("Please fill in all required fields");
      return;
    }
    // Validates that title and description are not empty (after trimming whitespace). If validation fails, sets an error message and exits early.
    try {
      setLoading(true);
      setError("");
      setSuccess("");
      // Starts the submission process by setting loading to true and clearing any previous error or success messages.

      const token = localStorage.getItem("token");
      // Retrieves the authentication token from browser's localStorage.
      const response = await axios.post(
        "/questions",
        {
          question: formData.title,
          question_description: formData.description,
          tag: formData.tag || null,
        },
        // Makes a POST request to the /questions endpoint with the form data and authorization header. The tag is sent as null if empty.
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("Question posted successfully:", response.data);

      // Show success message
      setSuccess("Question posted successfully! Redirecting to home...");

      // Clear form
      setFormData({
        title: "",
        description: "",
        tag: "",
      });
      // Clears the form by resetting all fields to empty strings.

      // Navigate to home page after 2 seconds
      setTimeout(() => {
        navigate("/");
      }, 2000);
    } catch (err) {
      console.error("Error posting question:", err);
      setError(
        err.response?.data?.msg || "Failed to post question. Please try again."
      );
    } finally {
      setLoading(false);
      // Always sets loading back to false after the request completes (whether successful or failed).
    }
  };

  return (
    <div className="question-page">
      <div className="question-container">
        <div className="question-header">
          <h1 className="question-title">Steps To Write A Good Question</h1>
          <ul className="question-steps">
            <li>Summarize your problem in a one-line title.</li>
            <li>Describe your problem in more detail.</li>
            <li>Describe what you tried and what you expected to happen.</li>
            <li>Review your question and post it here.</li>
          </ul>
        </div>

        <div className="question-form-section">
          <h2 className="form-title">Post Your Question</h2>

          {/* Success Message */}
          {success && <div className="success-message">{success}</div>}

          {/* Error Message */}
          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleSubmit} className="question-form">
            <div className="form-group">
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Question title"
                className="form-input"
                disabled={loading}
                required
              />
            </div>
            {/* Creates a controlled input field for the question title. It's disabled during loading and marked as required. The value is bound to formData.title and updates via handleChange. */}

            <div className="form-group">
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Question detail ..."
                className="form-textarea"
                rows="8"
                disabled={loading}
                required
              />
            </div>
            {/* Creates a controlled textarea for the question description with 8 rows, similar behavior to the title input. */}

            <div className="form-group">
              <input
                type="text"
                name="tag"
                value={formData.tag}
                onChange={handleChange}
                placeholder="Tag (optional)"
                className="form-input"
                disabled={loading}
              />
            </div>

            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? "Posting..." : "Post Question"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Question;


// Summary
// This is a Question Posting Component for a Q&A platform (similar to Stack Overflow). It allows authenticated users to submit questions with a title, description, and optional tag.
// Key Features:

// Form Management: Uses React hooks (useState) to manage form inputs, loading states, and messages
// Authentication: Retrieves JWT token from localStorage and includes it in API requests
// Validation: Ensures title and description are not empty before submission
// User Feedback: Displays success or error messages based on submission results
// Auto-navigation: Redirects users to the home page 2 seconds after successful submission
// Controlled Components: All form inputs are controlled by React state
// Loading States: Disables form inputs and changes button text during submission to prevent duplicate posts
// Error Handling: Gracefully handles API errors with try-catch and displays user-friendly messages
// Guidelines: Provides helpful tips for writing good questions

// Data Flow: User fills form → Submits → Validates → Sends POST request with auth token → Shows success/error → Clears form → Redirects to home page.