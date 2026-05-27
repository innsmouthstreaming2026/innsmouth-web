// ui.js - Interfaz de usuario (mensajes, loading, datos)
export function initUI() {
    console.log('UI inicializada');
}

export function mostrarMensaje(elemento, mensaje, tipo = 'error') {
    if (!elemento) return;
    elemento.innerText = mensaje;
    elemento.style.display = 'block';
    if (tipo === 'error') {
        elemento.style.color = '#ff8888';
    } else {
        elemento.style.color = '#00FF88';
    }
}

export function ocultarMensaje(elemento) {
    if (!elemento) return;
    elemento.style.display = 'none';
    elemento.innerText = '';
}

export function mostrarLoading(elemento) {
    if (!elemento) return;
    elemento.style.display = 'block';
}

export function ocultarLoading(elemento) {
    if (!elemento) return;
    elemento.style.display = 'none';
}

export function mostrarDatosUsuario(sesion, contenedorId = 'datosUsuario') {
    const container = document.getElementById(contenedorId);
    if (!container || !sesion) return;
    
    container.innerHTML = `
        <p>🐙 <strong>${sesion.nombre || 'Iniciado'}</strong></p>
        <p>📧 ${sesion.email}</p>
        <p>🔑 Clave MTE: <span class="clave-mte">${sesion.clave || 'No disponible'}</span></p>
        <p>📅 Miembro desde: ${new Date(sesion.fecha_registro).toLocaleDateString()}</p>
    `;
}