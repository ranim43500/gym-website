import React, { useState } from 'react';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <a href="#home">
              <h1><span className="logo-highlight">FIT</span>ZONE</h1>
            </a>
          </div>

          <nav className={`nav ${isMenuOpen ? 'open' : ''}`}>
            <ul className="nav-list">
              <li className="nav-item"><a href="#home" onClick={() => setIsMenuOpen(false)}>Accueil</a></li>
              <li className="nav-item"><a href="#about" onClick={() => setIsMenuOpen(false)}>À propos</a></li>
              <li className="nav-item"><a href="#classes" onClick={() => setIsMenuOpen(false)}>Cours</a></li>
              <li className="nav-item"><a href="#trainers" onClick={() => setIsMenuOpen(false)}>Coachs</a></li>
              <li className="nav-item"><a href="#membership" onClick={() => setIsMenuOpen(false)}>Abonnements</a></li>
              <li className="nav-item"><a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a></li>
            </ul>
            <a href="#membership" className="btn btn-header" onClick={() => setIsMenuOpen(false)}>S'inscrire</a>
          </nav>

          <div className="menu-toggle" onClick={toggleMenu}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;