// sesiones.js - Gestión de sesiones y localStorage
export function initSesiones() {
    console.log('Sistema de sesiones inicializado');
}

export function guardarUsuario(usuario) {
    let usuarios = JSON.parse(localStorage.getItem('usuarios_mte') || '[]');
    usuarios.push(usuario);
    localStorage.setItem('usuarios_mte', JSON.stringify(usuarios));
}

export function obtenerUsuarios() {
    return JSON.parse(localStorage.getItem('usuarios_mte') || '[]');
}

export function obtenerSesion() {
    return JSON.parse(localStorage.getItem('sesion_activa'));
}

export function actualizarSesion(usuario) {
    localStorage.setItem('sesion_activa', JSON.stringify(usuario));
}

export function limpiarSesion() {
    localStorage.removeItem('sesion_activa');
}

export function generarClaveMTE() {
    const letras = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
    const numeros = Math.floor(Math.random() * 10000);
    const letra1 = letras.charAt(Math.floor(Math.random() * letras.length));
    const letra2 = letras.charAt(Math.floor(Math.random() * letras.length));
    return `MTE-${letra1}${letra2}${numeros.toString().padStart(4, '0')}`;
}