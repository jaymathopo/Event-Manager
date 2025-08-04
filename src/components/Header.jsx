/* === components/Header.jsx === */
import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

// Navigation header component
function Header() {
  return (
    <header className="header">
      <nav>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/add-event">Add Event</Link>
        <Link to="/help">Help</Link>
      </nav>
    </header>
  );
}

export default Header;
