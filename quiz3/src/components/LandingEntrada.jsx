import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/LandingEntrada.css';

const LandingEntrada = () => {
    const navegar = useNavigate();

    const ir_al_login = () => {
        navegar('/LoginPages');
    };

    const ir_al_registro = () => {
        navegar('/Registro');
    };

    return (
        <div className="landing-principal">
            <div className="overlay-luces"></div>
            
            <div className="contenido-bienvenida">
                <div className="badge-temporada">Temporada 2026 </div>
                
                <h1 className="titulo-entrada">
                     SE EL MEJOR DE CANCHA CON <br />
                    <span className="texto-neon">GOAT BASKET</span>
                </h1>
                
                <p className="subtitulo-entrada">
                    Unite a la comunidad más grande de basket. Mirá los mejores clips, 
                    comprá equipación de GOAT y llevá tu juego al siguiente nivel.
                </p>

                <div className="acciones-entrada">
                    <button 
                        type="button" 
                        className="btn-entrada-pro" 
                        onClick={ir_al_login}
                    >
                        Iniciar Sesión
                    </button>
                    
                    <button 
                        type="button" 
                        className="btn-entrada-outline" 
                        onClick={ir_al_registro}
                    >
                        Crear Cuenta MVP
                    </button>
                </div>

                <div className="stats-rapidas">
                    <div className="stat-item">
                        <span className="stat-num">+10K</span>
                        <span className="stat-label">Jugadores</span>
                    </div>
                    <div className="stat-divider"></div>
                    <div className="stat-item">
                        <span className="stat-num">500+</span>
                        <span className="stat-label">Clips Diarios</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LandingEntrada;