import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "../Css/Navbar.css";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          Sin Gravedad
        </Link>
        
        <ul className="navbar-menu">
          <li className="navbar-item">
            <Link to="/" className="navbar-link">Inicio</Link>
          </li>
          
          {user && (
            <li className="navbar-item">
              <Link to="/eventos" className="navbar-link">Eventos</Link>
            </li>
          )}
          
          {(user?.rol === "admin" || user?.rol === "superadmin") && (
            <li className="navbar-item">
              <Link to="/dashboard" className="navbar-link">Dashboard</Link>
            </li>
          )}
          
          {!user ? (
            <li className="navbar-item">
              <Link to="/login" className="navbar-link">Login</Link>
            </li>
          ) : (
            <li className="navbar-item">
              <button onClick={logout} className="navbar-logout-btn">
                Salir
              </button>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;