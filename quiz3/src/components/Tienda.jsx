import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import { obtener_datos, registrar_dato } from '../services/apiServicios';
import '../styles/Tienda.css';

const Tienda = () => {
    const [productos, set_productos] = useState([]);
    const nombre_usuario = sessionStorage.getItem('user_name');

    useEffect(() => {
        cargar_productos_tienda();
    }, []);

    // 🟢 cargar_productos_tienda
    const cargar_productos_tienda = async () => {
        const datos = await obtener_datos('productos');
        set_productos(datos || []);
    };

    // 🟢 procesar_compra_goat
    const procesar_compra_goat = async (producto) => {
        // 1. Validar sesión
        if (!nombre_usuario) {
            return Swal.fire({
                title: '¡Suave, mae!',
                text: 'Ocupás iniciar sesión para comprar.',
                icon: 'warning',
                confirmButtonColor: '#57c785',
                background: '#01090d', 
                color: '#fff'
            });
        }

        // 2. Solicitar cantidad con SweetAlert2
        const { value: cantidad_seleccionada } = await Swal.fire({
            title: `¿Cuántos ${producto.nombre} querés?`,
            input: 'number',
            inputLabel: 'Cantidad de artículos',
            inputValue: 1,
            showCancelButton: true,
            confirmButtonText: 'Siguiente',
            cancelButtonText: 'Cancelar',
            confirmButtonColor: '#57c785',
            background: '#01090d',
            color: '#fff',
            inputAttributes: {
                min: 1,
                step: 1
            },
            inputValidator: (valor) => {
                if (!valor || valor <= 0) {
                    return '¡Tenés que llevar al menos uno, mae!';
                }
            }
        });

        // Si el usuario cancela la ventana de cantidad
        if (!cantidad_seleccionada) return;

        // 3. Calcular precio total dinámicamente
        const cantidad = parseInt(cantidad_seleccionada);
        const precio_total = producto.precio * cantidad;

        // 4. Confirmación final del fichaje
        const confirmacion = await Swal.fire({
            title: '¿Confirmar fichaje?',
            text: `Vas a comprar ${cantidad} unidad(es) de ${producto.nombre} por un total de ₡${precio_total}.`,
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: '¡Sí, comprar!',
            cancelButtonText: 'No, suave',
            confirmButtonColor: '#57c785',
            cancelButtonColor: '#d33',
            background: '#01090d', 
            color: '#fff'
        });

        if (!confirmacion.isConfirmed) return;

        // 5. Crear el objeto del pedido para la base de datos
        const nuevo_pedido = {
            cliente: nombre_usuario,
            producto: producto.nombre,
            cantidad: cantidad,
            precio: precio_total, // El precio ya subió según la cantidad
            fecha: new Date().toLocaleDateString(),
            estado: "Pendiente" 
        };

        const exito = await registrar_dato('pedidos', nuevo_pedido);

        if (exito) {
            Swal.fire({
                title: '¡Fichaje realizado!',
                text: `¡Listo! Tu pedido de ₡${precio_total} ya está en la lista.`,
                icon: 'success',
                confirmButtonColor: '#57c785',
                background: '#01090d', 
                color: '#fff'
            });
        }
    };

    return (
        <div className="contenedor-tienda">
            <h2 className="titulo-tienda">Equipación <span className="logo-accent">GOAT</span></h2>
            
            <div className="cuadricula-productos">
                {productos.map((item) => (
                    <div key={item.id} className="tarjeta-producto">
                        <div className="imagen-contenedor">
                            <img src={item.imagen} alt={item.nombre} className="producto-foto" />
                        </div>
                        
                        <div className="cuerpo-producto">
                            <h5 className="producto-titulo">{item.nombre}</h5>
                            <p className="producto-info">{item.descripcion}</p>
                        </div>
                        
                        <div className="pie-producto">
                            <span className="producto-precio">₡{item.precio}</span>
                            <button 
                                type="button" 
                                className="boton-comprar"
                                onClick={() => procesar_compra_goat(item)}
                            >
                                Comprar Ya
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Tienda;