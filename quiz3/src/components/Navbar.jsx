import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import '../styles/Navbar.css';

const Navbar = () => {
    const location = useLocation();
    const navegar = useNavigate();

    const usuario_nombre = sessionStorage.getItem('user_name');
    const usuario_rol = sessionStorage.getItem('user_role');

    const cerrar_sesion_pro = () => {
        sessionStorage.clear(); 
        Swal.fire({
            title: '¡Sesión cerrada!',
            text: 'Nos vemos en la próxima mejenga, mae.',
            icon: 'success',
            timer: 1500,
            showConfirmButton: false,
            background: '#01090d',
            color: '#fff'
        });
        navegar('/LoginPages');
    };

    return (
        <nav className="navbar-principal">
            <div className="navbar-container">
                <div className="navbar-logo">
                    <Link to="/CasitaPages">GOAT<span className="logo-accent">BASKET</span></Link>
                </div>

                <ul className="navbar-links">
                    <li>
                        <Link to="/CasitaPages" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>Inicio</Link>
                    </li>
                    <li>
                        <Link to="/clips" className={`nav-link ${location.pathname === '/clips' ? 'active' : ''}`}>Clips</Link>
                    </li>
                    <li>
                        <Link to="/TiendaPages" className={`nav-link ${location.pathname === '/TiendaPages' ? 'active' : ''}`}>Tienda</Link>
                    </li>

                    {usuario_nombre ? (
                        <div className="seccion-usuario">
                        
                            <li>
                                <Link to="/CarritoPages" className={`nav-link-carrito ${location.pathname === '/CarritoPages' ? 'active' : ''}`}>
                                    <span className="carrito-icon">🛒</span> Mis Pedidos
                                </Link>
                            </li>

                            <li className="item-usuario">
                                <Link to="/Usuario" className={`nav-link-perfil ${location.pathname === '/Usuario' ? 'active' : ''}`}>
                                    <span className="usuario-tag">MVP:</span> {usuario_nombre}
                                </Link>
                            </li>
                            
                            <li>
                                <button className="boton-logout" onClick={cerrar_sesion_pro}>Salir</button>
                            </li>
                        </div>
                    ) : (
                        <li>
                            <Link to="/LoginPages" className="nav-link-login">Entrar</Link>
                        </li>
                    )}
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;