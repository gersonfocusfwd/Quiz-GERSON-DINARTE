import React from 'react';
import Login from '../components/Login'; 
import FondoGalactico from '../components/FondoGalactico';

import '../styles/Auth.css';

const LoginPages = () => {
    return (
        <div className="auth-page-wrapper">
            <main className="auth-main-content">
                <Login />
                 <FondoGalactico />
            </main>
        </div>
    );
};

export default LoginPages;