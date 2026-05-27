// audio.js - Sonido ambiental
let sonidoActual = null;
let soundEnabled = false;
let currentTrack = 'olas';

export function initAudio() {
    const soundMainBtn = document.getElementById('soundMain');
    const soundTrackBtn = document.getElementById('soundTrack');
    
    if (soundMainBtn) {
        soundMainBtn.addEventListener('click', toggleSound);
    }
    
    if (soundTrackBtn) {
        soundTrackBtn.addEventListener('click', () => {
            if (currentTrack === 'olas') {
                setActiveSound('misterio');
            } else {
                setActiveSound('olas');
            }
            if (soundEnabled) {
                if (sonidoActual) sonidoActual.play().catch(e => console.log('Reactivando sonido'));
            }
        });
    }
}

function toggleSound() {
    soundEnabled = !soundEnabled;
    if (soundEnabled) {
        if (!sonidoActual) setActiveSound('olas');
        if (sonidoActual) sonidoActual.play().catch(e => {
            soundEnabled = false;
            actualizarBotones();
        });
    } else {
        if (sonidoActual) sonidoActual.pause();
    }
    actualizarBotones();
}

function setActiveSound(track) {
    if (sonidoActual) sonidoActual.pause();
    
    if (track === 'olas') {
        sonidoActual = new Audio('sonidos/dragon studio ocean waves.mp3');
        currentTrack = 'olas';
    } else {
        sonidoActual = new Audio('sonidos/profundos.mp3');
        currentTrack = 'misterio';
    }
    
    if (sonidoActual) {
        sonidoActual.loop = true;
        sonidoActual.volume = 0.25;
        if (soundEnabled) {
            sonidoActual.play().catch(e => console.log('Espera clic'));
        }
    }
    actualizarBotones();
}

function actualizarBotones() {
    const soundMainBtn = document.getElementById('soundMain');
    const soundTrackBtn = document.getElementById('soundTrack');
    
    if (soundMainBtn) {
        soundMainBtn.innerHTML = soundEnabled ? '🌊 AMBIENTE ACTIVO' : '🜁 INVOCAR AMBIENTE';
    }
    if (soundTrackBtn) {
        soundTrackBtn.innerHTML = currentTrack === 'olas' ? '🌊 CAMBIAR A OLAS' : '🜁 CAMBIAR A PROFUNDO';
    }
}