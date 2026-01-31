import React from 'react';
import './Trainers.css';

const Trainers = () => {
  const trainers = [
    {
      id: 1,
      name: 'Marc Dubois',
      specialization: 'Musculation & CrossFit',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      experience: '10 ans',
      quote: 'La discipline aujourd\'hui mènera à la fierté demain.'
    },
    {
      id: 2,
      name: 'Sophie Martin',
      specialization: 'Yoga & Pilates',
      image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80',
      experience: '8 ans',
      quote: 'Connectez votre corps et votre esprit pour une santé complète.'
    },
    {
      id: 3,
      name: 'Thomas Leroy',
      specialization: 'Cardio & Boxe',
      image: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80',
      experience: '12 ans',
      quote: 'Chaque goutte de sueur vous rapproche de votre objectif.'
    }
  ];

  return (
    <section id="trainers" className="trainers">
      <div className="container">
        <div className="section-title">
          <h2>Nos coachs experts</h2>
          <p>Rencontrez notre équipe de coachs certifiés et passionnés qui vous accompagneront dans votre transformation.</p>
        </div>
        
        <div className="trainers-grid">
          {trainers.map(trainer => (
            <div key={trainer.id} className="trainer-card">
              <div className="trainer-image">
                <img src={trainer.image} alt={trainer.name} />
                <div className="trainer-experience">{trainer.experience} d'expérience</div>
              </div>
              <div className="trainer-content">
                <h3>{trainer.name}</h3>
                <p className="trainer-specialization">{trainer.specialization}</p>
                <p className="trainer-quote">"{trainer.quote}"</p>
                <div className="trainer-social">
  <a href="https://instagram.com"><i className="fab fa-instagram"></i></a>
  <a href="https://facebook.com"><i className="fab fa-facebook"></i></a>
  <a href="https://twitter.com"><i className="fab fa-twitter"></i></a>
</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Trainers;