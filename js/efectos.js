// efectos.js - Efectos visuales (niebla, burbujas, cortina)
export function initEfectos() {
    iniciarNiebla();
    iniciarFAQ();
    iniciarCortina();
}

export function crearBurbujas(containerId, cantidad = 4) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = '';
    
    for (let i = 0; i < cantidad; i++) {
        const bubble = document.createElement('div');
        bubble.className = 'bubble';
        bubble.style.top = `${Math.random() * 100}%`;
        bubble.style.left = `${Math.random() * 100}%`;
        bubble.style.width = `${10 + Math.random() * 20}px`;
        bubble.style.height = bubble.style.width;
        bubble.style.animationDuration = `${3 + Math.random() * 5}s`;
        bubble.style.animationDelay = `${Math.random() * 3}s`;
        container.appendChild(bubble);
    }
}

export function iniciarNiebla() {
    const fogLayers = document.querySelectorAll('.fog-layer');
    if (fogLayers.length === 0) return;
    
    document.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth) - 0.5;
        const y = (e.clientY / window.innerHeight) - 0.5;
        fogLayers.forEach((layer, index) => {
            const speed = 20 + index * 10;
            layer.style.transform = `translateX(${x * speed}px) translateY(${y * speed}px)`;
        });
    });
}

export function iniciarFAQ() {
    document.querySelectorAll('.faq-question').forEach(question => {
        question.addEventListener('click', () => {
            const currentAnswer = question.nextElementSibling;
            const isOpen = currentAnswer.style.display === 'block';
            document.querySelectorAll('.faq-answer').forEach(answer => answer.style.display = 'none');
            if (!isOpen) currentAnswer.style.display = 'block';
        });
    });
}

export function iniciarCortina() {
    const heroContent = document.getElementById('heroContent');
    const btnCortina = document.getElementById('btnCortina');
    
    if (!heroContent || !btnCortina) return;
    
    let cuadroCerrado = localStorage.getItem('portalCerrado') === 'true';
    
    function actualizarPortal() {
        if (cuadroCerrado) {
            heroContent.classList.add('cerrado');
            btnCortina.innerHTML = '🜂 ABRIR EL PORTAL 🜂';
        } else {
            heroContent.classList.remove('cerrado');
            btnCortina.innerHTML = '🜁 CERRAR EL PORTAL 🜁';
        }
        localStorage.setItem('portalCerrado', cuadroCerrado);
    }
    
    actualizarPortal();
    
    btnCortina.addEventListener('click', () => {
        cuadroCerrado = !cuadroCerrado;
        actualizarPortal();
    });
    
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        if (!cuadroCerrado && window.scrollY > 100) {
            cuadroCerrado = true;
            actualizarPortal();
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {}, 100);
        }
    });
}