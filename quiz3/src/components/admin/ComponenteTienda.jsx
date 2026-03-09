import React, { useState, useEffect } from 'react';
import { obtener_datos, registrar_dato } from '../../services/apiServicios';
import Swal from 'sweetalert2';

const ComponenteTienda = () => {
    const [productos, set_productos] = useState([]);

    useEffect(() => {
        cargar_productos_desde_json();
    }, []);

    const cargar_productos_desde_json = async () => {
        const datos = await obtener_datos('productos');
        set_productos(datos);
    };


    const manejar_compra_producto = async (item) => {
        const usuario = sessionStorage.getItem('user_name');
        
        if (!usuario) {
            return Swal.fire('¡Falta Fichaje!', 'Logueate primero, mae.', 'warning');
        }

        const nuevo_pedido = {
            cliente: usuario,
            producto: item.nombre,
            precio: item.precio,
            fecha: new Date().toLocaleDateString(),
            estado: "Pendiente"
        };

        await registrar_dato(nuevo_pedido, 'pedidos');
        Swal.fire('¡Éxito!', 'Pedido enviado al Admin', 'success');
    };

    return (
        <section className="cuadricula-productos">
            {productos.map((p) => (
                <div key={p.id} className="tarjeta-producto">
                    <div className="imagen-contenedor">
                        <img src={p.imagen} alt={p.nombre} className="producto-foto" />
                    </div>
                    <div className="cuerpo-producto">
                        <h3 className="producto-titulo">{p.nombre}</h3>
                        <p className="producto-info">{p.descripcion}</p>
                    </div>
                    <div className="pie-producto">
                        <span className="producto-precio">₡{p.precio}</span>

                        <button 
                            className="boton-comprar" 
                            onClick={() => manejar_compra_producto(p)}
                        >
                            Comprar
                        </button>
                    </div>
                </div>
            ))}
        </section>
    );
};

export default ComponenteTienda;