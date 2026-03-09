import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CarritoUsuario from '../components/admin/CarritoUsuarios';
import FondoGalactico from '../components/FondoGalactico';

const CarritoPages = () => {
    return (
        <div className="page-wrapper">
            <Navbar />
            <main className="admin-container">
                <div className="admin-content-box" style={{marginTop: '100px'}}>
                    <h1 className="titulo-seccion-verde">Mis Pedidos</h1>
                    <p className="subtitulo-verde">Estado de tus fichajes en GOAT BASKET</p>
                    <CarritoUsuario />
                </div>
            </main>

            <Footer />
              <FondoGalactico />
        </div>
    );
};

export default CarritoPages;