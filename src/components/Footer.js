import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="logo">
              <h2><span className="logo-highlight">FIT</span>ZONE</h2>
            </div>
            <p>Votre destination fitness préférée depuis 2012. Nous nous engageons à vous aider à atteindre vos objectifs de santé et de bien-être.</p>
            <div className="social-links">
  <a href="https://facebook.com"><i className="fab fa-facebook-f"></i></a>
  <a href="https://instagram.com"><i className="fab fa-instagram"></i></a>
  <a href="https://twitter.com"><i className="fab fa-twitter"></i></a>
  <a href="https://youtube.com"><i className="fab fa-youtube"></i></a>
</div>
          </div>
          
          <div className="footer-section">
            <h3>Liens rapides</h3>
            <ul className="footer-links">
              <li><a href="#home">Accueil</a></li>
              <li><a href="#about">À propos</a></li>
              <li><a href="#classes">Cours</a></li>
              <li><a href="#trainers">Coachs</a></li>
              <li><a href="#membership">Abonnements</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h3>Nos horaires</h3>
            <ul className="footer-hours">
              <li><span>Lundi - Vendredi:</span> 6h - 23h</li>
              <li><span>Samedi:</span> 8h - 22h</li>
              <li><span>Dimanche:</span> 8h - 22h</li>
              <li><span>Jours fériés:</span> 9h - 18h</li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h3>Newsletter</h3>
            <p>Inscrivez-vous pour recevoir nos offres spéciales et conseils fitness.</p>
            <form className="newsletter-form">
              <input type="email" placeholder="Votre email" />
              <button type="submit" className="btn">S'inscrire</button>
            </form>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} FITZONE. Tous droits réservés.</p>
          <p>Développé avec ❤️ pour les passionnés de fitness</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;