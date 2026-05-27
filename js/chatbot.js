// chatbot.js - Guardián del Archivo
let enviando = false;
let nombreVisitante = localStorage.getItem('visitante_nombre') || '';

export function initChatbot() {
    const chatbot = document.getElementById('chatbot');
    const toggleBtn = document.getElementById('toggleChatbot');
    const sendBtn = document.getElementById('sendMessage');
    const input = document.getElementById('chatbotInput');
    
    if (!chatbot) return;
    
    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            chatbot.classList.toggle('minimized');
            const icon = toggleBtn.querySelector('i');
            if (icon) {
                if (chatbot.classList.contains('minimized')) {
                    icon.classList.remove('fa-chevron-down');
                    icon.classList.add('fa-chevron-up');
                } else {
                    icon.classList.remove('fa-chevron-up');
                    icon.classList.add('fa-chevron-down');
                }
            }
        });
    }
    
    if (sendBtn && input) {
        sendBtn.addEventListener('click', () => enviarMensaje(input));
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') enviarMensaje(input);
        });
    }
}

export async function enviarMensaje(input) {
    if (enviando) return;
    const message = input.value.trim();
    if (message === '') return;
    
    enviando = true;
    agregarMensaje(message, true);
    input.value = '';
    mostrarTyping();
    
    await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 500));
    const respuesta = obtenerRespuesta(message);
    ocultarTyping();
    agregarMensaje(respuesta, false);
    
    setTimeout(() => { enviando = false; }, 500);
}

function agregarMensaje(texto, esUsuario) {
    const container = document.getElementById('chatbotMessages');
    if (!container) return;
    
    const div = document.createElement('div');
    div.className = `message ${esUsuario ? 'user-message' : 'bot-message'}`;
    div.innerHTML = sanitizar(texto).replace(/\*([^*]+)\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
}

function mostrarTyping() {
    const container = document.getElementById('chatbotMessages');
    if (!container) return;
    
    const typingDiv = document.createElement('div');
    typingDiv.className = 'typing-indicator';
    typingDiv.id = 'typingIndicator';
    typingDiv.innerHTML = '<span>El Guardián está escribiendo</span><span></span><span></span>';
    container.appendChild(typingDiv);
    container.scrollTop = container.scrollHeight;
}

function ocultarTyping() {
    const typing = document.getElementById('typingIndicator');
    if (typing) typing.remove();
}

function sanitizar(texto) {
    return texto.replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function obtenerRespuesta(userInput) {
    const input = userInput.toLowerCase().trim();
    
    if (input.match(/\b(hola|buenas|saludos|qué tal|hey|oye)\b/i)) {
        if (nombreVisitante) {
            return `🌊 *El Guardián emerge desde las profundidades...*\n\nBienvenido de vuelta, *${nombreVisitante}*. ¿Qué deseas saber?`;
        }
        return "🌊 *El Guardián emerge desde las profundidades...*\n\nBienvenido al Archivo de Innsmouth. ¿En qué puedo ayudarte?";
    }
    
    if (input.match(/\b(plan|precio|costo|cuánto|pagar)\b/i)) {
        return "📜 *LOS NIVELES DEL ARCHIVO* 📜\n\n• 🐙 *BÁSICO*: $60 MXN / 15 días\n• 📜 *NORMAL*: $120 MXN / 60 días\n• 🔱 *VIP*: $190 MXN / 90 días\n\n✨ Sin renovación automática\n💳 Pago seguro vía PayPal o Gumroad";
    }
    
    if (input.match(/\b(clave|mté|mt e)\b/i)) {
        const sesion = JSON.parse(localStorage.getItem('sesion_activa'));
        if (sesion && sesion.clave) {
            return `🔐 Tu clave MTE es: *${sesion.clave}*. Guárdala bien.`;
        }
        return "🔐 Aún no tienes una clave MTE. Regístrate primero para obtenerla.";
    }
    
    return "🌊 *EL GUARDIÁN RESPONDE* 🌊\n\nPuedo ayudarte con planes, precios, tu clave MTE, o el catálogo. ¿Qué necesitas, iniciado?";
}