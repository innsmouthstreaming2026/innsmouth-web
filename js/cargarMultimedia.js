// ============================================================
// CARGA MULTIMEDIA CON MÚLTIPLES EXTENSIONES
// Soporta: Imágenes, Video, Audio
// Uso: cargarMultimedia(rutaBase, nombreArchivo, elementoDOM, tipo)
// tipo: 'img', 'video', 'audio'
// ============================================================

const cacheExtension = {};

const extensionesPorTipo = {
    img: ['.png', '.jpg', '.jpeg', '.jfif', '.webp', '.gif', '.PNG', '.JPG'],
    video: ['.mp4', '.webm', '.mov', '.avi', '.mkv'],
    audio: ['.mp3', '.wav', '.ogg', '.m4a', '.flac']
};

function cargarMultimedia(basePath, nombre, elemento, tipo = 'img') {
    // Verificar caché (ya sabemos qué extensión funciona)
    if (cacheExtension[nombre]) {
        const ruta = `${basePath}${nombre}${cacheExtension[nombre]}`;
        if (tipo === 'img') {
            elemento.src = ruta;
        } else {
            elemento.src = ruta;
            elemento.load?.();
        }
        console.log(`📦 [CACHÉ] Cargado: ${ruta}`);
        return;
    }
    
    const listaExt = extensionesPorTipo[tipo] || extensionesPorTipo.img;
    let indice = 0;
    
    function probarSiguiente() {
        if (indice >= listaExt.length) {
            console.error(`❌ No se pudo cargar: ${nombre} (ninguna extensión funcionó)`);
            if (tipo === 'img') {
                elemento.style.display = 'none';
            }
            return;
        }
        
        const ext = listaExt[indice];
        const ruta = `${basePath}${nombre}${ext}`;
        
        if (tipo === 'img') {
            elemento.src = ruta;
            elemento.onload = () => {
                cacheExtension[nombre] = ext;
                console.log(`✅ Imagen cargada: ${ruta}`);
                elemento.style.display = '';
            };
            elemento.onerror = () => {
                indice++;
                probarSiguiente();
            };
        } else {
            // Video o audio
            elemento.src = ruta;
            const eventoExito = (tipo === 'video') ? 'oncanplay' : 'oncanplaythrough';
            elemento[eventoExito] = () => {
                cacheExtension[nombre] = ext;
                console.log(`✅ ${tipo.toUpperCase()} cargado: ${ruta}`);
            };
            elemento.onerror = () => {
                indice++;
                probarSiguiente();
            };
            elemento.load();
        }
    }
    
    probarSiguiente();
}