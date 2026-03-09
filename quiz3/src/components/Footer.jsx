import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Footer.css';

const Footer = () => {
    const obtener_anio = () => new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-section">
                    <h3>GOAT<span>BASKET</span></h3>
                    <p>Tu destino número uno para los mejores clips y moda de baloncesto.</p>
                </div>

                <div className="footer-section">
                    <h4>Explorar</h4>
                    <ul>
                        <li><Link to="/CasitaPages">Inicio</Link></li>
                        <li><Link to="/clips">Clips de Basket</Link></li>
                        <li><Link to="/TiendaPages">Tienda</Link></li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h4>Comunidad</h4>
                    <ul>
                        <li><a href="#!">NBA Fans</a></li>
                        <li><a href="#!">Entrenamientos</a></li>
                        <li><a href="#!">Estadísticas</a></li>
                    </ul>
                </div>
            </div>

            <div className="footer-bottom">
                <p>&copy; {obtener_anio()} GOAT BASKET. Todos los derechos reservados.</p>
            </div>
        </footer>
    );
};

export default Footer;