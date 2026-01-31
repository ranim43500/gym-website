import React from 'react';
import './Classes.css';

const Classes = () => {
  const classes = [
    {
      id: 1,
      name: 'Cardio Training',
      description: 'Séances intensives pour améliorer votre endurance et brûler des calories.',
      image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      schedule: 'Lun, Mer, Ven - 9h, 18h'
    },
    {
      id: 2,
      name: 'Musculation',
      description: 'Développez votre force et sculptez votre corps avec nos programmes personnalisés.',
      image: 'https://images.unsplash.com/photo-1534367507877-0edd93bd013b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      schedule: 'Mar, Jeu, Sam - 10h, 19h'
    },
    {
      id: 3,
      name: 'Yoga & Pilates',
      description: 'Améliorez votre flexibilité, équilibre et réduction du stress.',
      image: 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      schedule: 'Lun, Mer, Ven - 8h, 17h'
    },
    {
      id: 4,
      name: 'CrossFit',
      description: 'Entraînement fonctionnel à haute intensité pour des résultats rapides.',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      schedule: 'Mar, Jeu, Sam - 7h, 18h'
    },
    {
      id: 5,
      name: 'Boxe Fitness',
      description: 'Combinez cardio, renforcement et techniques de boxe pour un entraînement complet.',
      image: 'https://images.unsplash.com/photo-1599058917765-a780eda1e71e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80',
      schedule: 'Lun, Mer, Ven - 16h, 20h'
    },
    {
      id: 6,
      name: 'Zumba',
      description: 'Dansez et brûlez des calories dans une ambiance festive et énergique.',
      image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      schedule: 'Mar, Jeu - 18h, Sam - 11h'
    }
  ];

  return (
    <section id="classes" className="classes">
      <div className="container">
        <div className="section-title">
          <h2>Nos cours</h2>
          <p>Découvrez notre large sélection de cours collectifs adaptés à tous les niveaux.</p>
        </div>
        
        <div className="classes-grid">
          {classes.map(cls => (
            <div key={cls.id} className="class-card">
              <div className="class-image">
                <img src={cls.image} alt={cls.name} />
                <div className="class-overlay">
                  <span className="class-schedule">{cls.schedule}</span>
                </div>
              </div>
              <div className="class-content">
                <h3>{cls.name}</h3>
                <p>{cls.description}</p>
                <a href="#contact" className="btn btn-class">Réserver</a>
              </div>
            </div>
          ))}
        </div>
        
        <div className="classes-cta">
          <p>Vous ne trouvez pas le cours qui vous convient? Nos coachs peuvent créer un programme personnalisé pour vous!</p>
          <a href="#contact" className="btn">Contactez-nous</a>
        </div>
      </div>
    </section>
  );
};

export default Classes;