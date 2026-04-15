import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Layout = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const onLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="container">
      <header className="header">
        <h1>Store Rating Platform</h1>
        <div className="header-actions">
          {user && <span>{user.name} ({user.role})</span>}
          <nav>
            <Link to="/">Home</Link>
            {user && <Link to="/password">Update Password</Link>}
            {!user && <Link to="/signup">Signup</Link>}
            {!user && <Link to="/login">Login</Link>}
          </nav>
          {user && <button onClick={onLogout}>Logout</button>}
        </div>
      </header>
      {children}
    </div>
  );
};

export default Layout;
