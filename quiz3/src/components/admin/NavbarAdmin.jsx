import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import '../../styles/NavbarAdmin.css';

const NavbarAdmin = () => {
    const navegar = useNavigate();
    const nombre_admin = sessionStorage.getItem('user_name');

    const cerrar_sesion_admin = () => {
        sessionStorage.clear();
        Swal.fire({
            title: 'Sesión Cerrada',
            text: 'Descansé, jefe. La liga está en buenas manos.',
            icon: 'success',
            background: '#01090d',
            color: '#fff'
        });
        navegar('/LoginPages');
    };

    return (
        <nav className="navbar-principal admin-mode">
            <div className="navbar-container">
                <div className="navbar-logo">
                    <Link to="/AdminDashboardPages">GOAT<span className="logo-accent">ADMIN</span></Link>
                </div>

                <ul className="navbar-links">
                    <li>
                        <Link to="/CasitaPages" className="nav-link">Ver Sitio Público</Link>
                    </li>
                    <div className="seccion-usuario">
                        <li className="item-usuario">
                            <span className="usuario-tag">BOSS:</span> 
                            <span className="txt-blanco"> {nombre_admin}</span>
                        </li>
                        <li>
                            <button className="boton-logout" onClick={cerrar_sesion_admin}>Cerrar Panel</button>
                        </li>
                    </div>
                </ul>
            </div>
        </nav>
    );
};

export default NavbarAdmin;