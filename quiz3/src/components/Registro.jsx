import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Swal from 'sweetalert2';

const Registro = () => {
    const [datos, set_datos] = useState({ 
        nombre: '', 
        correo: '', 
        clave: '', 
        confirmar_clave: '', 
        rol: 'cliente' 
    });
    
    const navegar = useNavigate();

    // 🟢 manejar_cambios_input
    const manejar_cambios_input = (e) => {
        set_datos({ ...datos, [e.target.name]: e.target.value });
    };

    // 🟢 validar_formato_correo
    const validar_formato_correo = (email) => {
        // Expresión regular para forzar que termine en @gmail.com
        const patron = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
        return patron.test(email);
    };

    // 🟢 ejecutar_registro_pro
    const ejecutar_registro_pro = async () => {
        const { nombre, correo, clave, confirmar_clave } = datos;

        // 1. Validar campos vacíos
        if (!nombre || !correo || !clave || !confirmar_clave) {
            return Swal.fire({ icon: 'error', title: '¡Suave un toque!', text: 'Faltan datos en la cancha, mae.', background: '#01090d', color: '#fff' });
        }

        // 2. Validar que sea @gmail.com obligatoriamente
        if (!validar_formato_correo(correo)) {
            return Swal.fire({ 
                icon: 'warning', 
                title: 'Correo no válido', 
                text: 'Solo aceptamos jugadores con cuenta @gmail.com para este equipo.', 
                background: '#01090d', 
                color: '#fff' 
            });
        }

        // 3. Validar largo de clave
        if (clave.length < 6) {
            return Swal.fire({ icon: 'warning', title: 'Clave muy corta', text: 'Mínimo 6 caracteres para que sea segura.', background: '#01090d', color: '#fff' });
        }

        // 4. Validar coincidencia de claves
        if (clave !== confirmar_clave) {
            return Swal.fire({ icon: 'error', title: 'No coinciden', text: 'Las contraseñas no son iguales.', background: '#01090d', color: '#fff' });
        }

        try {
            // 5. Validar si el correo ya existe en la base de datos (Doble seguridad)
            const respuesta_busqueda = await fetch(`http://localhost:3000/usuarios?correo=${correo}`);
            const usuarios_encontrados = await respuesta_busqueda.json();

            if (usuarios_encontrados.length > 0) {
                return Swal.fire({ 
                    icon: 'info', 
                    title: 'Jugador ya en lista', 
                    text: 'Este correo ya está registrado. ¡Mejor iniciá sesión!', 
                    background: '#01090d', 
                    color: '#fff' 
                });
            }

            // Si todo está bien, preparamos el envío
            const { confirmar_clave: _, ...usuario_final } = datos;
            
            await fetch("http://localhost:3000/usuarios", {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(usuario_final)
            });

            Swal.fire({ 
                icon: 'success', 
                title: '¡Fichaje Exitoso!', 
                text: 'Bienvenido a GOATBASKET', 
                showConfirmButton: false, 
                timer: 2000, 
                background: '#01090d', 
                color: '#fff' 
            });

            navegar('/LoginPages');

        } catch (error) {
            console.error("Error en el registro:", error);
            Swal.fire({ icon: 'error', title: 'Error de conexión', text: 'El servidor está fuera de la cancha.', background: '#01090d', color: '#fff' });
        }
    };

    return (
        <div className="auth-card">
            <h2 className="titulo-auth">Nuevo Jugador</h2>
            <div className="contenedor-inputs">
                <input name="nombre" type="text" placeholder="Nombre completo" className="input-pro" onChange={manejar_cambios_input} />
                <input name="correo" type="email" placeholder="Correo (@gmail.com)" className="input-pro" onChange={manejar_cambios_input} />
                <input name="clave" type="password" placeholder="Contraseña (mín. 6)" className="input-pro" onChange={manejar_cambios_input} />
                <input name="confirmar_clave" type="password" placeholder="Confirmar contraseña" className="input-pro" onChange={manejar_cambios_input} />
                
                <select name="rol" className="select-pro" onChange={manejar_cambios_input}>
                    <option value="cliente">Soy Cliente</option>
                </select>

                <button className="boton-registro" onClick={ejecutar_registro_pro}>Unirse al Equipo</button>
            </div>

            <div className="auth-footer">
                <p>¿Ya sos parte del equipo?</p>
                <Link to="/LoginPages" className="link-registro">¡Iniciá sesión!</Link>
            </div>
        </div>
    );
};

export default Registro;