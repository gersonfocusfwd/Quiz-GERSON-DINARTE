import React from 'react';
import { Link } from 'react-router-dom';
import "../styles/Casita.css";

const Casita = () => {
  return (
    <div className="home-container">

      <section className="hero-section hero-simplified">
        <h1 className="gradient-text">Conviértete en el GOAT</h1>
        <p className="hero-subtitle">
          Tu portal definitivo al mundo del baloncesto. Disfruta de la acción y equípate como un profesional.
        </p>
        <div className="hero-actionsActions hero-centered">
          <Link to="/clips" className="btn-primary">Ver Clips</Link>
          <Link to="/TiendaPages" className="btn-secondary">Tienda</Link>
        </div>
      </section>

      <section className="destacados-section">
        <div className="destacados-grid">
          
          <div className="destacado-card">
            <div className="destacado-icon-wrap">
              <span className="destacado-icon">🔥</span>
            </div>
            <div className="destacado-content">
              <h3>Acción al Instante</h3>
              <p>No te pierdas las jugadas más virales y los mates más espectaculares de la semana.</p>
              <Link to="/clips" className="destacado-link">Explorar Clips →</Link>
            </div>
          </div>

          <div className="destacado-card">
            <div className="destacado-icon-wrap">
              <span className="destacado-icon">👟</span>
            </div>
            <div className="destacado-content">
              <h3>Estilo Pro</h3>
              <p>Encuentra las zapatillas de tus ídolos y la equipación oficial de los mejores equipos.</p>
              <Link to="/TiendaPages" className="destacado-link">Ir a la Tienda →</Link>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};

export default Casita;