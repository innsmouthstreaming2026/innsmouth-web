// app.js - Orquestador principal
import { initAuth, verificarSesion } from './auth.js';
import { initChatbot } from './chatbot.js';
import { initAudio } from './audio.js';
import { initMenu } from './menu.js';
import { initSesiones } from './sesiones.js';
import { initEfectos } from './efectos.js';
import { initUI, mostrarDatosUsuario } from './ui.js';

// Inicializar todo cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    initAuth();
    initChatbot();
    initAudio();
    initMenu();
    initSesiones();
    initEfectos();
    initUI();
    
    // Verificar sesión activa (para páginas protegidas)
    const sesion = verificarSesion();
    if (sesion && window.location.pathname.includes('archivo.html')) {
        mostrarDatosUsuario(sesion, 'datosUsuario');
    }
});