import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';

const Usuario = () => {
    const [perfil, set_perfil] = useState({ nombre: '', correo: '', clave: '' });
    const [id_usuario, set_id_usuario] = useState(null);

    useEffect(() => {
        const nombre_sesion = sessionStorage.getItem('user_name');
        const cargar_datos_usuario = async () => {
            const respuesta = await fetch(`http://localhost:3000/usuarios?nombre=${nombre_sesion}`);
            const datos = await respuesta.json();
            if (datos.length > 0) {
                set_perfil(datos[0]);
                set_id_usuario(datos[0].id);
            }
        };
        cargar_datos_usuario();
    }, []);

    const manejar_cambios = (e) => {
        set_perfil({ ...perfil, [e.target.name]: e.target.value });
    };

    const actualizar_perfil_pro = async () => {

        const resultado = await Swal.fire({
            title: '¿Seguro, mae?',
            text: "Vas a cambiar tu información de jugador.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#57c785',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Sí, ¡cambialo!',
            cancelButtonText: 'Mejor no',
            background: '#01090d',
            color: '#fff'
        });

        if (resultado.isConfirmed) {
            try {
                await fetch(`http://localhost:3000/usuarios/${id_usuario}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(perfil)
                });

                sessionStorage.setItem('user_name', perfil.nombre);

                Swal.fire({
                    title: '¡Listo!',
                    text: 'Tu perfil ha sido actualizado.',
                    icon: 'success',
                    background: '#01090d',
                    color: '#fff',
                    showConfirmButton: false,
                    timer: 1500
                });
            } catch (error) {
                Swal.fire('Error', 'No se pudo conectar con el server', 'error');
            }
        }
    };

    return (
        <div className="perfil-card">
            <h2 className="titulo-perfil">Tu Perfil GOAT</h2>
            <div className="avatar-placeholder">{perfil.nombre.charAt(0)}</div>
            
            <div className="contenedor-inputs-perfil">
                <label className="label-pro">Nombre de Jugador</label>
                <input name="nombre" value={perfil.nombre} className="input-pro" onChange={manejar_cambios} />

                <label className="label-pro">Correo Electrónico</label>
                <input name="correo" value={perfil.correo} className="input-pro" onChange={manejar_cambios} />

                <label className="label-pro">Contraseña</label>
                <input name="clave" type="password" value={perfil.clave} className="input-pro" onChange={manejar_cambios} />

                <button className="boton-actualizar" onClick={actualizar_perfil_pro}>
                    Guardar Cambios
                </button>
            </div>
        </div>
    );
};

export default Usuario;