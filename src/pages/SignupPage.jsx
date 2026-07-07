import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";
import { toast } from "react-toastify";
import "../styles/Auth.css";

function SignupPage() {
  const navigate = useNavigate();

  // ============================================
  // Store the form values
  // ============================================
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  // ============================================
  // Signup Function
  // ============================================
  const signup = async () => {

    // Check if fields are empty
    if (!form.email || !form.password) {
      toast.error("Please fill all fields");
      return;
    }

    try {

      // ============================================
      // Call .NET Register API
      // POST: https://localhost:7226/api/User/Register
      // ============================================
      const response = await api.post("/User/Register", {
        email: form.email,
        password: form.password,
      });

      // ============================================
      // Display response in console
      // ============================================
      console.log("========== REGISTER RESPONSE ==========");
      console.log("Full Response:", response);
      console.log("Response Data:", response.data);

      // ============================================
      // Show Success Message
      // ============================================
      toast.success("Account Created Successfully");

      // ============================================
      // Redirect user to Login Page
      // ============================================
      navigate("/loginpage");

    } catch (error) {

      // ============================================
      // Display Error in Console
      // ============================================
      console.log("========== REGISTER ERROR ==========");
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

        <h1>Create Account</h1>

        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) =>
            setForm({
              ...form,
              email: e.target.value,
            })
          }
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) =>
            setForm({
              ...form,
              password: e.target.value,
            })
          }
          required
        />

        <button onClick={signup}>
          Signup
        </button>

        <p>
          Already have an account?{" "}
          <Link to="/loginpage">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}

export default SignupPage;