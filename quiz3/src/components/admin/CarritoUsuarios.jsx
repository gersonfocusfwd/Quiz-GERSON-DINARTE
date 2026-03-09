import React, { useState, useEffect } from 'react';
import { obtener_datos, eliminar_dato } from '../../services/apiServicios'; // Asegúrate de tener eliminar_dato en tu API
import Swal from 'sweetalert2';
import '../../styles/Carrito.css';

const CarritoUsuario = () => {
    const [mis_pedidos, set_mis_pedidos] = useState([]);
    const nombre_usuario = sessionStorage.getItem('user_name');

    useEffect(() => {
        cargar_pedidos_personales();
    }, []);

    // 🟢 cargar_pedidos_personales
    const cargar_pedidos_personales = async () => {
        try {
            const todos_los_pedidos = await obtener_datos('pedidos');
            const filtrados = todos_los_pedidos.filter(p => p.cliente === nombre_usuario);
            set_mis_pedidos(filtrados);
        } catch (error) {
            console.error("Error cargando pedidos:", error);
        }
    };

    // 🟢 ejecutar_eliminacion_pedido
    const ejecutar_eliminacion_pedido = async (id_pedido) => {
        const resultado = await Swal.fire({
            title: '¿Estás seguro, mae?',
            text: "Vas a sacar este producto de tu equipo.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#28a745', // Verde GOAT
            cancelButtonColor: '#d33',
            confirmButtonText: 'Sí, sacalo',
            cancelButtonText: 'No, dejalo ahí',
            background: '#01090d',
            color: '#fff'
        });

        if (resultado.isConfirmed) {
            try {
                // Llamamos al servicio para borrar de la base de datos
                await eliminar_dato('pedidos', id_pedido);
                
                // Actualizamos el estado local para que desaparezca de la tabla sin recargar
                set_mis_pedidos(mis_pedidos.filter(p => p.id !== id_pedido));

                Swal.fire({
                    title: '¡Eliminado!',
                    text: 'El producto fue sacado del carrito.',
                    icon: 'success',
                    background: '#01090d',
                    color: '#fff',
                    timer: 1500,
                    showConfirmButton: false
                });
            } catch (error) {
                Swal.fire({
                    icon: 'error',
                    title: 'Hubo un error',
                    text: 'No pudimos quitar el producto, intentá más tarde.',
                    background: '#01090d',
                    color: '#fff'
                });
            }
        }
    };

    return (
        <section className="contenedor-tabla-carrito">
            {mis_pedidos.length > 0 ? (
                <table className="tabla-pro">
                    <thead>
                        <tr>
                            <th>Producto</th>
                            <th>Precio</th>
                            <th>Estado</th>
                            <th>Acción</th>
                        </tr>
                    </thead>
                    <tbody>
                        {mis_pedidos.map((pedido) => (
                            <tr key={pedido.id}>
                                <td className="txt-blanco" style={{ fontWeight: '800' }}>{pedido.producto}</td>
                                <td className="txt-verde">₡{pedido.precio}</td>
                                <td>
                                    <span className={`badge-estado ${pedido.estado.toLowerCase()}`}>
                                        {pedido.estado}
                                    </span>
                                </td>
                                <td>
                                    {/* 🟢 El evento click directo en el botón */}
                                    <button 
                                        className="boton-eliminar-pro" 
                                        onClick={() => ejecutar_eliminacion_pedido(pedido.id)}
                                    >
                                        Quitar
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            ) : (
                <div className="carrito-vacio">
                    <p className="txt-gris">Aún no has hecho ningún fichaje, mae. ¡Pasá por la tienda!</p>
                </div>
            )}
        </section>
    );
};

export default CarritoUsuario;