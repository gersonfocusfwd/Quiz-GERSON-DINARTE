import React from 'react';
import Registro from '../components/Registro'; 
import FondoGalactico from '../components/FondoGalactico';
import '../styles/Auth.css';

const RegistroPages = () => {
    return (
        <div className="auth-page-wrapper">
            <main className="auth-main-content">
                <Registro />
                 <FondoGalactico />
            </main>
            
        </div>
    );
};

export default RegistroPages;