import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar(){
  return(
    <header className="site-header">
      <div className="nav-container">
        <div className="logo">MANIMARAN P</div>

        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/skills">Skills</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/contacts">Contact</Link>
        </nav>
      </div>
    </header>
  )
}

export default Navbar;