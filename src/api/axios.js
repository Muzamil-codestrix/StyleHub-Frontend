// Import the Axios library to make HTTP requests
import axios from "axios";

// Create a reusable Axios instance
const api = axios.create({

  // Base URL of your .NET Web API
  // All requests will start with this URL
  // Example:
  // api.post("/User/Login")
  // becomes
  // https://localhost:7226/api/User/Login
  baseURL: "https://localhost:7226/api",

  // Default headers that will be sent with every request
  headers: {

    // Tell the backend that we're sending JSON data
    "Content-Type": "application/json",
  },
});

// ======================================================
// Axios Request Interceptor
// This code runs BEFORE every API request is sent.
// ======================================================
api.interceptors.request.use(

  // 'config' contains the current request configuration
  (config) => {

    // Read the JWT token from localStorage
    const token = localStorage.getItem("token");

    // Check if a token exists
    if (token) {

      // Add the JWT token to the Authorization header
      // ASP.NET Core will use this token to authenticate the user
      config.headers.Authorization = `Bearer ${token}`;

      // Display the token in the browser console (for debugging only)
      console.log("JWT Token:", token);
    }

    // Return the updated request configuration
    return config;
  },

  // This runs if an error occurs before sending the request
  (error) => {

    // Pass the error back to the calling code
    return Promise.reject(error);
  }
);

// Export this Axios instance so it can be used anywhere in the project
export default api;