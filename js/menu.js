// menu.js - Menú flotante y conexiones
let conexionesActuales = 47;

export function initMenu() {
    const menuButton = document.getElementById('menuButton');
    const menuContent = document.getElementById('menuContent');
    
    if (menuButton && menuContent) {
        menuButton.addEventListener('click', () => {
            menuContent.classList.toggle('show');
        });
        
        document.addEventListener('click', (e) => {
            if (!menuButton.contains(e.target) && !menuContent.contains(e.target)) {
                menuContent.classList.remove('show');
            }
        });
    }
    
    actualizarConexiones();
    setInterval(actualizarConexiones, 30000);
}

export function actualizarConexiones() {
    const cambio = Math.floor(Math.random() * 5) - 2;
    let nuevoValor = conexionesActuales + cambio;
    if (nuevoValor < 30) nuevoValor = 30;
    if (nuevoValor > 99) nuevoValor = 99;
    conexionesActuales = nuevoValor;
    
    const conexionesSpan = document.getElementById('menuConexionesCount');
    if (conexionesSpan) {
        conexionesSpan.textContent = conexionesActuales;
    }
    
    const estados = ['estable', 'inestable', 'agitado'];
    const estadoTexto = { estable: 'Portal Estable', inestable: 'Mareas inestables', agitado: 'Profundidades agitadas' };
    const estadoActual = Math.floor(Math.random() * 3);
    const portalStatusText = document.getElementById('menuPortalStatusText');
    if (portalStatusText) {
        portalStatusText.textContent = estadoTexto[estados[estadoActual]];
    }
}