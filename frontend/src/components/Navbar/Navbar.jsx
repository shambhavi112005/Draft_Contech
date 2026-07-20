import "./Navbar.css";
import { Building2 } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

function Navbar({ openLogin, openSignup }) {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">

      <div className="logo">
        <div className="logo-icon">
          <Building2 size={18} />
        </div>

        <h2>ConTech Intelligence</h2>
      </div>

      <div className="nav-links">

        {user ? (
          <>
            <span className="profile-name">
              My Profile
            </span>

            <button
              className="signup-btn"
              onClick={logout}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <button
              className="login-btn"
              onClick={openLogin}
            >
              Log In
            </button>

            <button
              className="signup-btn"
              onClick={openSignup}
            >
              Sign Up
            </button>
          </>
        )}

      </div>

    </nav>
  );
}

export default Navbar;