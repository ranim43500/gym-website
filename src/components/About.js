import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="section-title">
          <h2>À propos de nous</h2>
          <p>Découvrez pourquoi nous sommes la salle de sport préférée de la région depuis plus de 10 ans.</p>
        </div>
        
        <div className="about-content">
          <div className="about-image">
            <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" alt="Notre salle de sport" />
          </div>
          <div className="about-text">
            <h3>Votre transformation commence ici</h3>
            <p>FITZONE a été fondé en 2012 avec une vision simple: créer un espace où chacun, quel que soit son niveau de forme physique, peut atteindre ses objectifs de santé et de bien-être.</p>
            <p>Notre salle de sport de 2000m² est équipée des dernières technologies en matière de fitness, avec des zones dédiées pour chaque type d'entraînement.</p>
            
            <div className="features">
              <div className="feature">
                <div className="feature-icon">💪</div>
                <div className="feature-text">
                  <h4>Équipement de qualité</h4>
                  <p>Matériel Technogym et Life Fitness de dernière génération</p>
                </div>
              </div>
              
              <div className="feature">
                <div className="feature-icon">👥</div>
                <div className="feature-text">
                  <h4>Communauté active</h4>
                  <p>Rejoignez une communauté motivée et bienveillante</p>
                </div>
              </div>
              
              <div className="feature">
                <div className="feature-icon">🏆</div>
                <div className="feature-text">
                  <h4>Résultats garantis</h4>
                  <p>Programmes personnalisés pour des résultats optimaux</p>
                </div>
              </div>
            </div>
            
            <a href="#contact" className="btn">Visitez-nous</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;