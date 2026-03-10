import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";

function Header() {

  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div>

      {isAuthenticated ? (
        <>
          <span>{user?.name}</span>
          <button onClick={handleLogout}>Logout</button>
        </>
      ) : (
        <button onClick={()=>navigate("/login")}>
          Login
        </button>
      )}

    </div>
  );
}

export default Header;