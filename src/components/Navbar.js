import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  return (
    <nav style={nav}>
      <h3>MyApp</h3>

      <div>
        <Link to="/dashboard" style={link}>Home</Link>
        <Link to="/jadwal" style={link}>Jadwal</Link>
        <Link to="/profil" style={link}>Profil</Link>

        <button onClick={() => navigate("/")} style={logout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;

/* STYLE */
const nav = {
  background: "#0f172a",
  padding: "10px",
  display: "flex",
  justifyContent: "space-between",
  color: "white"
};

const link = {
  marginLeft: "10px",
  color: "white",
  textDecoration: "none"
};

const logout = {
  marginLeft: "10px",
  cursor: "pointer"
};