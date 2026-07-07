import "../styles/Navbar.css";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { signOut } from "firebase/auth";
import { auth } from "../services/firebase";

function Navbar() {
  const navigate = useNavigate();

  // track login state
  const [loggedIn, setLoggedIn] = useState(false);

  // check login on page load
  useEffect(() => {
    setLoggedIn(!!localStorage.getItem("token"));
  }, []);

  // logout function
  const handleLogout = async () => {
    try {
      await signOut(auth);

      // remove user data
      localStorage.removeItem("token");

      // update UI immediately
      setLoggedIn(false);

      // redirect
      navigate("/loginpage");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <nav className="navbar">
      {/* LOGO */}
      <Link to="/homepage" className="logo">
        StyleHub
      </Link>

      {/* NAV LINKS */}
      <div className="nav-links">
        <NavLink to="/homepage">Home</NavLink>
        <NavLink to="/blog">Blog</NavLink>
        <NavLink to="/resources">Resources</NavLink>
        <NavLink to="/cart">🛒 Cart</NavLink>

        {/* only show profile if logged in */}
        {loggedIn && <NavLink to="/profilepage">Profile</NavLink>}

        {/* auth buttons */}
        {!loggedIn ? (
          <>
            <NavLink to="/loginpage">Login</NavLink>
            <NavLink to="/signuppage">Signup</NavLink>
          </>
        ) : (
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
