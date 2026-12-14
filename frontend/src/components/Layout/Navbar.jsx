import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { api, errMsg } from "../../api.js";
import { useAuth } from "../../Context.jsx";

const Navbar = () => {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();

  const logout = async () => {
    try {
      await api.get("/user/logout");
      setUser(null);
      toast.success("Logged out");
      navigate("/login");
    } catch (e) {
      toast.error(errMsg(e));
    }
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">🏠 RoomRent</Link>
      <div className="links">
        <Link to="/rooms">Rooms</Link>

        {user?.role === "Owner" && (
          <>
            <Link to="/room/post">Post Room</Link>
            <Link to="/room/me">My Rooms</Link>
            <Link to="/inquiry/received">Inquiries</Link>
          </>
        )}

        {user?.role === "Tenant" && <Link to="/inquiry/me">My Inquiries</Link>}

        {user ? (
          <>
            <span className="hello">Hi, {user.name.split(" ")[0]} ({user.role})</span>
            <button className="btn btn-outline" onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="btn">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;