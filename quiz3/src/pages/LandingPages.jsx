import React from 'react';
import LandingEntrada from '../components/LandingEntrada';
import FondoGalactico from '../components/FondoGalactico';


const LandingPages = () => {
    
    return (
        <main className="main-landing-container">
           
            <FondoGalactico />

            <section className="seccion-hero-entrada">
                <LandingEntrada />
            </section>

        </main>
    );
};

export default LandingPages;