// auth.js - Autenticación
export let usuarioActual = null;

export function initAuth() {
    const sesion = JSON.parse(localStorage.getItem('sesion_activa'));
    if (sesion) {
        usuarioActual = sesion;
    }
}

export function login(email, password) {
    const usuarios = JSON.parse(localStorage.getItem('usuarios_mte') || '[]');
    const usuario = usuarios.find(u => u.email === email && u.contrasena === password);
    
    if (usuario) {
        usuarioActual = usuario;
        localStorage.setItem('sesion_activa', JSON.stringify(usuario));
        return true;
    }
    return false;
}

export function registro(nombre, email, contrasena, clave) {
    const usuarios = JSON.parse(localStorage.getItem('usuarios_mte') || '[]');
    const nuevoUsuario = {
        nombre: nombre,
        email: email,
        contrasena: contrasena,
        clave: clave,
        fecha_registro: new Date().toISOString()
    };
    usuarios.push(nuevoUsuario);
    localStorage.setItem('usuarios_mte', JSON.stringify(usuarios));
    localStorage.setItem('sesion_activa', JSON.stringify(nuevoUsuario));
    usuarioActual = nuevoUsuario;
    return true;
}

export function logout() {
    localStorage.removeItem('sesion_activa');
    usuarioActual = null;
    window.location.href = 'index.html';
}

export function verificarSesion() {
    if (!usuarioActual) {
        usuarioActual = JSON.parse(localStorage.getItem('sesion_activa'));
    }
    return usuarioActual;
}