// ========== CONTROL DE SESIÓN MTE ==========

function haySesionActiva() {
    try {
        return localStorage.getItem('sesion_activa') === 'true';
    } catch (e) {
        return false;
    }
}

function obtenerUsuarioActual() {
    try {
        const u = localStorage.getItem('usuario_actual');
        return u ? JSON.parse(u) : null;
    } catch (e) {
        return null;
    }
}

function iniciarSesion(email, password) {
    try {
        const usuarios = JSON.parse(localStorage.getItem('usuarios_mte') || '[]');
        const user = usuarios.find(u => u.email === email && u.contrasena === password);

        if (user) {
            localStorage.setItem('sesion_activa', 'true');
            localStorage.setItem('usuario_actual', JSON.stringify(user));
            reiniciarIntentosFallidos();
            return true;
        }
        registrarIntentoFallido();
        return false;
    } catch (e) {
        console.warn("Login error:", e);
        return false;
    }
}

function cerrarSesion() {
    try {
        localStorage.removeItem('sesion_activa');
        localStorage.removeItem('usuario_actual');
    } catch (e) {}
}

function protegerRuta() {
    try {
        if (localStorage.getItem('sesion_activa') !== 'true') {
            window.location.href = 'acceso.html';
            return false;
        }
        return true;
    } catch (e) {
        return false;
    }
}

function obtenerIntentosFallidos() {
    try {
        return Number(localStorage.getItem('intentos_fallidos')) || 0;
    } catch (e) {
        return 0;
    }
}

function registrarIntentoFallido() {
    try {
        if (estaBloqueado()) return;
        let i = obtenerIntentosFallidos() + 1;
        localStorage.setItem('intentos_fallidos', String(i));
        if (i >= 3) {
            localStorage.setItem('bloqueado_hasta', String(Date.now() + 5 * 60 * 1000));
        }
    } catch (e) {}
}

function reiniciarIntentosFallidos() {
    try {
        localStorage.setItem('intentos_fallidos', '0');
        localStorage.removeItem('bloqueado_hasta');
    } catch (e) {}
}

function estaBloqueado() {
    try {
        const bloqueado = Number(localStorage.getItem('bloqueado_hasta')) || 0;
        if (bloqueado > Date.now()) return true;
        if (bloqueado && bloqueado <= Date.now()) reiniciarIntentosFallidos();
        return false;
    } catch (e) {
        return false;
    }
}

function redirigirSegunEstado() {
    try {
        if (localStorage.getItem('sesion_activa') === 'true') {
            window.location.href = 'archivo.html';
        } else {
            window.location.href = 'acceso.html';
        }
    } catch (e) {}
}

// ========== PRECARGAR USUARIOS DE PRUEBA (con campos completos) ==========
function precargarUsuarios() {
    const usuarios = localStorage.getItem('usuarios_mte');
    if (!usuarios || usuarios === '[]') {
        const fechaActual = new Date().toISOString();
        const usuariosPorDefecto = [
            { 
                email: "admin@mte.com", 
                contrasena: "admin123", 
                nombre: "Administrador",
                clave: "MTE-ADMIN-001",
                fecha_registro: fechaActual
            },
            { 
                email: "usuario@prueba.com", 
                contrasena: "123456", 
                nombre: "Usuario Prueba",
                clave: "MTE-USER-001",
                fecha_registro: fechaActual
            },
            { 
                email: "demo@mte.com", 
                contrasena: "demo123", 
                nombre: "Usuario Demo",
                clave: "MTE-DEMO-001",
                fecha_registro: fechaActual
            }
        ];
        localStorage.setItem('usuarios_mte', JSON.stringify(usuariosPorDefecto));
        console.log("✅ Usuarios de prueba precargados en localStorage");
    }
}

// Ejecutar precarga al cargar el script
precargarUsuarios();