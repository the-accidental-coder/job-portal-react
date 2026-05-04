import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/useAuth";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login"); // ✅ redirect after logout
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm px-4">
      
      {/* Logo */}
      <Link className="navbar-brand fw-bold" to="/">
        JobPortal
      </Link>

      {/* Right side */}
      <div className="ms-auto d-flex align-items-center gap-2">
        
        <Link className="nav-link" to="/">Home</Link>
        <Link className="nav-link" to="/about">About</Link>

        {!user ? (
          <>
            <Link className="btn btn-outline-primary btn-sm" to="/login">
              Login
            </Link>
            <Link className="btn btn-primary btn-sm" to="/">
              Register
            </Link>
          </>
        ) : (
          <button
            className="btn btn-outline-danger btn-sm"
            onClick={handleLogout}
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;