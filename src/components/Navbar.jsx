import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>React Portfolio</h2>

      <div className="nav-links">
        <Link to="/">Home</Link> {"   "}{" "}{" "}
        <Link to="/router">Router</Link> {" "} {" "}{" "}
        <Link to="/props">Props</Link> {" "}
        <Link to="/state">useState</Link>{" "}
        <Link to="/effect">useEffect</Link>{" "}
        <Link to="/theme">Theme</Link>{" "}
        <Link to="/gallery">Gallery</Link>{" "}
        <Link to="/team">Team</Link>{" "}
      </div>
    </nav>
  );
}

export default Navbar;