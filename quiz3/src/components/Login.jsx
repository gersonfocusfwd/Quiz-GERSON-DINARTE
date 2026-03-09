import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Swal from 'sweetalert2';
import { obtener_datos } from '../services/apiServicios';

const Login = () => {
    const [correo, set_correo] = useState('');
    const [clave, set_clave] = useState('');
    const navegar = useNavigate();

    const ejecutar_login_pro = async () => {
        Swal.fire({ 
            title: 'Entrando a la cancha...', 
            allowOutsideClick: false, 
            didOpen: () => Swal.showLoading(), 
            background: '#01090d', 
            color: '#fff' 
        });

        try {
            const usuarios = await obtener_datos('usuarios');
            const usuario_encontrado = usuarios.find(u => 
                u.correo.toLowerCase().trim() === correo.toLowerCase().trim() && 
                u.clave.toString().trim() === clave.toString().trim()
            );

            if (usuario_encontrado) {
                sessionStorage.setItem('user_role', usuario_encontrado.rol);
                sessionStorage.setItem('user_name', usuario_encontrado.nombre);

                Swal.fire({ 
                    icon: 'success', 
                    title: `¡Hola, ${usuario_encontrado.nombre}!`, 
                    showConfirmButton: false, 
                    timer: 1500, 
                    background: '#01090d', 
                    color: '#fff' 
                });

                if (usuario_encontrado.rol === 'admin') {
                    navegar('/AdminDashboardPages');
                } else {
                    navegar('/CasitaPages');
                }
            } else {
                Swal.fire({ icon: 'error', title: '¡Error!', text: 'Credenciales inválidas.', background: '#01090d', color: '#fff' });
            }
        } catch (error) {
            Swal.fire({ icon: 'error', title: 'Error', text: 'Servidor fuera.', background: '#01090d', color: '#fff' });
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h2 className="auth-title">Ingreso <span className="highlight">GOAT</span></h2>
                <p className="auth-subtitle">Ponete los tenis y entrá a la cancha</p>
                
                <div className="auth-form">
                    <div className="group-input">
                        <label className="label-verde">Correo Electrónico</label>
                        <input 
                            type="email" 
                            className="input-custom"
                            placeholder="ejemplo@goat.com" 
                            onChange={e => set_correo(e.target.value)} 
                        />
                    </div>

                    <div className="group-input">
                        <label className="label-verde">Contraseña</label>
                        <input 
                            type="password" 
                            className="input-custom"
                            placeholder="••••••••" 
                            onChange={e => set_clave(e.target.value)} 
                        />
                    </div>

                    <button className="btn-login-pro" onClick={ejecutar_login_pro}>
                        ENTRAR A JUGAR
                    </button>
                </div>

                <div className="auth-footer">
                    <p>¿Aún no estás en el equipo? <Link to="/Registro" className="link-fichar">¡Fichá aquí!</Link></p>
                </div>
            </div>
        </div>
    );
};

export default Login;