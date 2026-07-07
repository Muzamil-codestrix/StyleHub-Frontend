import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import { ToastContainer } from "react-toastify";
import { CartProvider } from "./context/CartContext";

// ======================================================
// Application Entry Point
// ======================================================

// NOTE:
// StrictMode has been removed temporarily.
// React StrictMode intentionally renders components
// twice in Development Mode, which can make debugging
// API calls and console logs confusing.
// You can add it back later after debugging.

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <CartProvider>
      <App />
      <ToastContainer position="bottom-right" />
    </CartProvider>
  </BrowserRouter>
);