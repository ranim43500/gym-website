import React from 'react';
import './Membership.css';

const Membership = () => {
  const plans = [
    {
      id: 1,
      name: 'Basique',
      price: '29',
      period: 'par mois',
      features: [
        'Accès à la salle aux heures normales',
        'Équipements de musculation',
        '1 cours collectif par semaine',
        'Accès aux vestiaires',
        'Verrouillage annuel'
      ],
      highlighted: false
    },
    {
      id: 2,
      name: 'Premium',
      price: '49',
      period: 'par mois',
      features: [
        'Accès illimité 24h/24',
        'Tous les équipements premium',
        'Cours collectifs illimités',
        'Sauna et hammam',
        '1 séance avec coach par mois',
        'Programme nutritionnel',
        'Sans engagement'
      ],
      highlighted: true
    },
    {
      id: 3,
      name: 'Famille',
      price: '89',
      period: 'par mois',
      features: [
        '4 membres de la même famille',
        'Accès illimité 24h/24',
        'Tous les équipements premium',
        'Cours collectifs illimités',
        'Sauna et hammam',
        '2 séances avec coach par mois',
        'Sans engagement'
      ],
      highlighted: false
    }
  ];

  return (
    <section id="membership" className="membership">
      <div className="container">
        <div className="section-title">
          <h2>Nos abonnements</h2>
          <p>Choisissez l'abonnement qui correspond le mieux à vos objectifs et à votre budget.</p>
        </div>
        
        <div className="plans-grid">
          {plans.map(plan => (
            <div key={plan.id} className={`plan-card ${plan.highlighted ? 'highlighted' : ''}`}>
              {plan.highlighted && <div className="plan-badge">Le plus populaire</div>}
              <div className="plan-header">
                <h3>{plan.name}</h3>
                <div className="plan-price">
                  <span className="currency">€</span>
                  <span className="amount">{plan.price}</span>
                  <span className="period">/{plan.period}</span>
                </div>
              </div>
              
              <div className="plan-features">
                <ul>
                  {plan.features.map((feature, index) => (
                    <li key={index}>
                      <i className="fas fa-check"></i>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <a href="#contact" className={`btn ${plan.highlighted ? '' : 'btn-secondary'}`}>
                Choisir ce plan
              </a>
            </div>
          ))}
        </div>
        
        <div className="membership-note">
          <p><i className="fas fa-info-circle"></i> Tous nos abonnements incluent l'accès à tous les équipements et une consultation gratuite avec un coach pour définir vos objectifs.</p>
        </div>
      </div>
    </section>
  );
};

export default Membership;