import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import { obtener_datos, registrar_dato, eliminar_dato, actualizar_dato } from '../../services/apiServicios';

const AdminDashboard = () => {
    const [usuarios, set_usuarios] = useState([]);
    const [clips, set_clips] = useState([]);
    const [pedidos, set_pedidos] = useState([]);
    const [productos, set_productos] = useState([]);
    const [vista, set_vista] = useState('usuarios');
    const [editando_id, set_editando_id] = useState(null);

    const [nuevo_clip, set_nuevo_clip] = useState({ titulo: '', tiktokId: '', imagen: '' });
    const [nuevo_prod, set_nuevo_prod] = useState({ nombre: '', precio: 0, imagen: '', descripcion: '', categoria: 'Equipamiento' });

    useEffect(() => {
        cargar_datos_dashboard();
    }, [vista]);

    const cargar_datos_dashboard = async () => {
        const [u, c, p, pr] = await Promise.all([
            obtener_datos('usuarios'),
            obtener_datos('clips'),
            obtener_datos('pedidos'),
            obtener_datos('productos')
        ]);
        set_usuarios(u || []);
        set_clips(c || []);
        set_pedidos(p || []);
        set_productos(pr || []);
    };

    const cancelar_edicion = () => {
        set_editando_id(null);
        set_nuevo_clip({ titulo: '', tiktokId: '', imagen: '' });
        set_nuevo_prod({ nombre: '', precio: 0, imagen: '', descripcion: '', categoria: 'Equipamiento' });
    };

    const guardar_clip_pro = async () => {
        const { titulo, tiktokId, imagen } = nuevo_clip;
        if (!titulo || !tiktokId || !imagen) {
            return Swal.fire('¡Ojo!', 'Título, ID de TikTok y URL de imagen son obligatorios.', 'warning');
        }

        if (editando_id) {
            await actualizar_dato('clips', editando_id, nuevo_clip);
            Swal.fire('¡Éxito!', 'Clip actualizado correctamente.', 'success');
        } else {
            await registrar_dato('clips', nuevo_clip);
            Swal.fire('¡Canasta!', 'Nuevo clip publicado en la galería.', 'success');
        }
        cancelar_edicion();
        cargar_datos_dashboard();
    };

    const guardar_producto_pro = async () => {
        const { nombre, precio, imagen, descripcion } = nuevo_prod;

        if (!nombre || !imagen || !descripcion) {
            return Swal.fire('¡Falta info!', 'Todos los campos del producto son necesarios.', 'warning');
        }

        if (precio <= 0) {
            return Swal.fire('¡Precio inválido!', 'El precio debe ser mayor a 0, mae.', 'error');
        }

        if (editando_id) {
            await actualizar_dato('productos', editando_id, nuevo_prod);
            Swal.fire('Actualizado', 'Producto modificado con éxito.', 'success');
        } else {
            await registrar_dato('productos', nuevo_prod);
            Swal.fire('¡A la venta!', 'Nuevo artículo agregado a la tienda.', 'success');
        }
        cancelar_edicion();
        cargar_datos_dashboard();
    };

    const manejar_estado_venta = async (pedido) => {
        const estados = { 'Pendiente': 'Enviado', 'Enviado': 'Entregado', 'Entregado': 'Finalizado' };
        const proximo = estados[pedido.estado] || 'Pendiente';

        if (pedido.estado === 'Finalizado') return Swal.fire('Completado', 'Este pedido ya se cerró.', 'info');

        const confirm = await Swal.fire({
            title: '¿Avanzar logística?',
            text: `Pasar pedido a: ${proximo}`,
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: '#57c785',
            background: '#01090d', color: '#fff'
        });

        if (confirm.isConfirmed) {
            await actualizar_dato('pedidos', pedido.id, { ...pedido, estado: proximo });
            cargar_datos_dashboard();
        }
    };

    return (
        <div className="admin-container">
            <h1 className="titulo-seccion-verde">Panel de Control GOAT</h1>
            
            <div className="admin-tabs">
                <button className={vista === 'usuarios' ? 'btn-tab-activo' : 'btn-tab'} onClick={() => {set_vista('usuarios'); cancelar_edicion()}}>Jugadores</button>
                <button className={vista === 'clips' ? 'btn-tab-activo' : 'btn-tab'} onClick={() => {set_vista('clips'); cancelar_edicion()}}>Clips</button>
                <button className={vista === 'productos' ? 'btn-tab-activo' : 'btn-tab'} onClick={() => {set_vista('productos'); cancelar_edicion()}}>🏀 Inventario</button>
                <button className={vista === 'pedidos' ? 'btn-tab-activo' : 'btn-tab'} onClick={() => {set_vista('pedidos'); cancelar_edicion()}}>🛒 Ventas</button>
            </div>

            <div className="admin-content-box">
                
                {vista === 'usuarios' && (
                    <table className="tabla-pro">
                        <thead>
                            <tr><th>Nombre</th><th>Correo</th><th>Acción</th></tr>
                        </thead>
                        <tbody>
                            {usuarios.map(u => (
                                <tr key={u.id}>
                                    <td>{u.nombre}</td>
                                    <td>{u.correo}</td>
                                    <td><button className="btn-borrar" onClick={() => eliminar_dato('usuarios', u.id).then(cargar_datos_dashboard)}>Eliminar</button></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}

                {vista === 'clips' && (
                    <>
                        <div className="formulario-admin">
                            <h3 className="subtitulo-verde">{editando_id ? '✏️ Editando Video' : '🎥 Nuevo TikTok'}</h3>
                            <input type="text" placeholder="Título" className="input-pro" value={nuevo_clip.titulo} onChange={e => set_nuevo_clip({...nuevo_clip, titulo: e.target.value})} />
                            <input type="text" placeholder="ID TikTok" className="input-pro" value={nuevo_clip.tiktokId} onChange={e => set_nuevo_clip({...nuevo_clip, tiktokId: e.target.value})} />
                            <input type="text" placeholder="URL Imagen Portada" className="input-pro" value={nuevo_clip.imagen} onChange={e => set_nuevo_clip({...nuevo_clip, imagen: e.target.value})} />
                            <button className="btn-confirmar-admin" onClick={guardar_clip_pro}>{editando_id ? 'Guardar Cambios' : 'Publicar Clip'}</button>
                        </div>
                        <table className="tabla-pro">
                            <thead><tr><th>Foto</th><th>Título</th><th>Acciones</th></tr></thead>
                            <tbody>
                                {clips.map(c => (
                                    <tr key={c.id}>
                                        <td><img src={c.imagen} alt="thumb" style={{width:'40px', borderRadius:'5px'}} /></td>
                                        <td>{c.titulo}</td>
                                        <td>
                                            <button className="btn-tab" onClick={() => {set_nuevo_clip(c); set_editando_id(c.id); window.scrollTo(0,0)}}>Editar</button>
                                            <button className="btn-borrar" onClick={() => eliminar_dato('clips', c.id).then(cargar_datos_dashboard)}>Borrar</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </>
                )}

                {vista === 'productos' && (
                    <>
                        <div className="formulario-admin">
                            <h3 className="subtitulo-verde">{editando_id ? '✏️ Editando Producto' : '🎒 Nuevo Artículo'}</h3>
                            <input type="text" placeholder="Nombre" className="input-pro" value={nuevo_prod.nombre} onChange={e => set_nuevo_prod({...nuevo_prod, nombre: e.target.value})} />
                            <input type="number" placeholder="Precio (₡)" className="input-pro" value={nuevo_prod.precio} onChange={e => set_nuevo_prod({...nuevo_prod, precio: Number(e.target.value)})} />
                            <input type="text" placeholder="URL Imagen" className="input-pro" value={nuevo_prod.imagen} onChange={e => set_nuevo_prod({...nuevo_prod, imagen: e.target.value})} />
                            <textarea placeholder="Descripción" className="input-pro" style={{height:'60px'}} value={nuevo_prod.descripcion} onChange={e => set_nuevo_prod({...nuevo_prod, descripcion: e.target.value})} />
                            <button className="btn-confirmar-admin" onClick={guardar_producto_pro}>{editando_id ? 'Guardar Cambios' : 'Añadir a Tienda'}</button>
                        </div>
                        <table className="tabla-pro">
                            <thead><tr><th>Foto</th><th>Producto</th><th>Precio</th><th>Acciones</th></tr></thead>
                            <tbody>
                                {productos.map(p => (
                                    <tr key={p.id}>
                                        <td><img src={p.imagen} alt="thumb" style={{width:'40px'}} /></td>
                                        <td>{p.nombre}</td>
                                        <td className="txt-verde">₡{p.precio}</td>
                                        <td>
                                            <button className="btn-tab" onClick={() => {set_nuevo_prod(p); set_editando_id(p.id); window.scrollTo(0,0)}}>Editar</button>
                                            <button className="btn-borrar" onClick={() => eliminar_dato('productos', p.id).then(cargar_datos_dashboard)}>Borrar</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </>
                )}

                {vista === 'pedidos' && (
                    <table className="tabla-pro">
                        <thead>
                            <tr><th>Cliente</th><th>Producto</th><th>Estado</th><th>Acciones</th></tr>
                        </thead>
                        <tbody>
                            {pedidos.map(p => (
                                <tr key={p.id}>
                                    <td>{p.cliente}</td>
                                    <td>{p.producto}</td>
                                    <td><span className={`badge-estado ${p.estado.toLowerCase()}`}>{p.estado}</span></td>
                                    <td>
                                        <button className="btn-confirmar-admin" onClick={() => manejar_estado_venta(p)}>Logística</button>
                                        <button className="btn-borrar" style={{marginLeft:'5px'}} onClick={() => eliminar_dato('pedidos', p.id).then(cargar_datos_dashboard)}>🗑️</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;