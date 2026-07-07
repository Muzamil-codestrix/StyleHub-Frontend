import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { toast } from "react-toastify";
import "../styles/Auth.css";

function LoginPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleLogin = async (e) => {
    e.preventDefault();

    // Check if fields are empty
    if (!form.email || !form.password) {
      toast.error("Please fill all fields");
      return;
    }

    try {
      // ============================================
      // STEP 1 - Call .NET Login API
      // ============================================
      const response = await api.post("/User/Login", {
        email: form.email,
        password: form.password,
      });

      // ============================================
      // STEP 2 - Review Backend Response
      // ============================================
      console.log("========== LOGIN RESPONSE ==========");
      console.log("Full Response:", response);
      console.log("Response Data:", response.data);
      console.log("JWT Token:", response.data.token);

      // ============================================
      // STEP 3 - Save JWT Token
      // ============================================
      localStorage.setItem("token", response.data.token);

      // Save email (optional)
      localStorage.setItem("email", form.email);

      // ============================================
      // STEP 4 - Verify Local Storage
      // ============================================
      console.log("========== LOCAL STORAGE ==========");
      console.log("Stored Token:", localStorage.getItem("token"));
      console.log("Stored Email:", localStorage.getItem("email"));

      toast.success("Login Successful");

      // Redirect to Home Page
      navigate("/homepage");

    } catch (error) {

      // ============================================
      // Show Error
      // ============================================
      console.log("========== LOGIN ERROR ==========");
      console.error(error);

      if (error.response) {
        console.log("Status:", error.response.status);
        console.log("Response:", error.response.data);
        toast.error(error.response.data);
      } else {
        toast.error("Unable to connect to the server.");
      }
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Welcome Back</h1>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
            required
          />

          <button type="submit">
            Login
          </button>
        </form>

        <p>
          Don't have an account?{" "}
          <Link to="/signuppage">Signup</Link>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;