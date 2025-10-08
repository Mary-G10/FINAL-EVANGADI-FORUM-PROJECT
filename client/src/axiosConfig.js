import axios from "axios";

const axiosBase = axios.create({
  baseURL: "http://localhost:5500/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export default axiosBase;


// Imports the axios library, which is a popular HTTP client for making API requests in JavaScript
// Creates a custom axios instance called axiosBase with predefined configuration settings
// Sets the base URL for all requests made with this instance. Any endpoint you call will be prefixed with this URL (e.g., if you call /users, the full URL will be http://localhost:5500/api/users)
// Configures default headers for all requests. Here it sets the Content-Type to application/json, telling the server that requests will send JSON data





// Summary
// This code creates a reusable, pre-configured axios instance for making HTTP requests to a local API server. Instead of writing the base URL and headers for every request throughout your application, you configure them once here. When you import axiosBase in other files, all requests automatically use http://localhost:5500/api as the base URL and include JSON headers. This promotes DRY (Don't Repeat Yourself) principles and makes it easy to update API configuration in one central location.