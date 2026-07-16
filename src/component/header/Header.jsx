import { useState } from "react";
import { Link } from "react-router-dom";
import "./Header.css";

function Header() {
  const [menu, setMenu] = useState(false);

  return (
    <header className="header">
      <div className="container">

        <Link to="/" className="logo">
          MaintainIQ
        </Link>

        {/* Desktop Menu */}
        <div className="desktop-menu">
          <Link to="/login?role=admin" className="btn btn-primary">
            Admin Login
          </Link>

          <Link
            to="/login?role=technician"
            className="btn btn-outline-primary"
          >
            Technician Login
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="menu-btn"
          onClick={() => setMenu(!menu)}
        >
          ☰
        </button>

      </div>

      {/* Mobile Dropdown */}

      <div className={`mobile-menu ${menu ? "show-menu" : ""}`}>

        <Link
          to="/login"
          className="btn btn-outline-primary w-100"
          onClick={() => setMenu(false)}
        >
          Admin Login
        </Link>

        <Link
          to="/login"
          className="btn btn-outline-primary w-100"
          onClick={() => setMenu(false)}
        >
          Technician Login
        </Link>

      </div>
    </header>
  );
}

export default Header;