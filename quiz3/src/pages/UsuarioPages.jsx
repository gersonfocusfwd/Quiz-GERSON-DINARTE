import React from 'react';
import Navbar from '../components/Navbar';
import Usuario from '../components/Usuario';
import Footer from '../components/Footer';
import '../styles/Perfil.css';
import FondoGalactico from '../components/FondoGalactico';

const UsuarioPages = () => {
    return (
        <div className="perfil-page-wrapper">
            <Navbar />
            <main className="perfil-main-content">
                <Usuario />
            </main>
            <Footer />
            <FondoGalactico />
        </div>
    );
};

export default UsuarioPages;