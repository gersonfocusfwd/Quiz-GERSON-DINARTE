const BASE_URL = "http://localhost:3000";
export const obtener_datos = async (recurso) => {
    try {
        const respuesta = await fetch(`${BASE_URL}/${recurso}`);
        if (!respuesta.ok) throw new Error(`No se pudo obtener ${recurso}`);
        return await respuesta.json();
    } catch (error) {
        console.error(`Error obteniendo ${recurso}, mae:`, error);
        return [];
    }
};


export const registrar_dato = async (recurso, objeto) => {
    try {
        const respuesta = await fetch(`${BASE_URL}/${recurso}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(objeto)
        });
        if (!respuesta.ok) throw new Error(`No se pudo registrar en ${recurso}`);
        return await respuesta.json();
    } catch (error) {
        console.error(`Error registrando en ${recurso}, mae:`, error);
        return null;
    }
};


export const eliminar_dato = async (recurso, id) => {
    try {
        const respuesta = await fetch(`${BASE_URL}/${recurso}/${id}`, {
            method: 'DELETE'
        });
        if (!respuesta.ok) throw new Error(`No se pudo eliminar de ${recurso}`);
        return true;
    } catch (error) {
        console.error(`Error eliminando en ${recurso}, mae:`, error);
        return false;
    }
};


export const actualizar_dato = async (recurso, id, datos_actualizados) => {
    try {
        const respuesta = await fetch(`${BASE_URL}/${recurso}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(datos_actualizados)
        });
        if (!respuesta.ok) throw new Error(`No se pudo actualizar en ${recurso}`);
        return await respuesta.json();
    } catch (error) {
        console.error(`Error al actualizar en ${recurso}, mae:`, error);
        return null;
    }
};