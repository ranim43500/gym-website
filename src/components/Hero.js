import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">Transformez votre corps, <span className="highlight">renforcez votre esprit</span></h1>
          <p className="hero-subtitle">Rejoignez la meilleure salle de sport de la ville avec des équipements de pointe et des coachs certifiés.</p>
          <div className="hero-buttons">
            <a href="#membership" className="btn">Commencez aujourd'hui</a>
            <a href="#about" className="btn btn-secondary">En savoir plus</a>
          </div>
        </div>
      </div>
      
      {/* Statistiques */}
      <div className="hero-stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <h3>500+</h3>
              <p>Membres satisfaits</p>
            </div>
            <div className="stat-item">
              <h3>25+</h3>
              <p>Cours hebdomadaires</p>
            </div>
            <div className="stat-item">
              <h3>15</h3>
              <p>Coachs experts</p>
            </div>
            <div className="stat-item">
              <h3>7j/7</h3>
              <p>Ouvert 24h/24</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;