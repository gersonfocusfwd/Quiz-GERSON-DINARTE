import React, { useState, useEffect } from 'react';
import ComponentesClips from '../components/ComponentesClips';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { obtener_datos } from '../services/apiServicios'; 
import FondoGalactico from '../components/FondoGalactico';

function ClipsPages() {
    const [lista_clips, set_lista_clips] = useState([]);

    useEffect(() => {
        const cargar_jugadas = async () => {
            const datos = await obtener_datos('clips');
            set_lista_clips(datos);
        };
        cargar_jugadas();
    }, []);

    return (
        <div className="clips-page">
            <Navbar />
            
            <header className="clips-header">
                <h1 className="gradient-text">Mejores clips de jugadores</h1>
                <p>Jugadores</p>
            </header>

            <main className="contenedor-principal">
                {lista_clips.length > 0 ? (
                    <ComponentesClips clips={lista_clips} />
                ) : (
                    <div className="cargando-box">
                        <p>Calentando en la banca (Cargando clips...)</p>
                    </div>
                )}
            </main>

            <Footer />

            <FondoGalactico />
        </div>
    );
}

export default ClipsPages;