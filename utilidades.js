// ==========================================
// FUNCIONES DE UTILIDAD GENERAL
// ==========================================
// Este archivo contiene funciones que se usan en toda la aplicación

// ==========================================
// FUNCIONES DE BÚSQUEDA Y NAVEGACIÓN
// ==========================================

// Buscar un producto por su ID
function buscarProductoPorId(id) {
    return productos.find(producto => producto.id === id);
}

// Ir a una sección específica de la página
function irASeccion(idSeccion) {
    const seccion = document.getElementById(idSeccion);
    if (seccion) {
        seccion.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// ==========================================
// FUNCIONES DE MENSAJES Y NOTIFICACIONES
// ==========================================

// Mostrar mensaje de notificación (toast)
function mostrarMensaje(mensaje, tipo = 'success') {
    const toast = document.getElementById('toast');
    const mensajeElemento = document.getElementById('toastMessage');
    
    if (toast && mensajeElemento) {
        mensajeElemento.textContent = mensaje;
        
        // Cambiar color según el tipo de mensaje
        switch (tipo) {
            case 'error':
                toast.style.background = '#e74c3c';
                break;
            case 'warning':
                toast.style.background = '#f39c12';
                break;
            case 'info':
                toast.style.background = '#3498db';
                break;
            default: // success
                toast.style.background = '#27ae60';
        }
        
        toast.classList.add('show');
        
        // Ocultar después de 3 segundos
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }
}

// ==========================================
// FUNCIONES DE TIEMPO Y EVENTOS
// ==========================================

// Función para esperar antes de ejecutar (debounce)
// Útil para búsquedas en tiempo real
function esperarYEjecutar(funcion, tiempoEspera) {
    let timeout;
    return function ejecutarDespuesDeEsperar(...argumentos) {
        const ejecutarMasTarde = () => {
            clearTimeout(timeout);
            funcion(...argumentos);
        };
        clearTimeout(timeout);
        timeout = setTimeout(ejecutarMasTarde, tiempoEspera);
    };
}

// ==========================================
// FUNCIONES DE ALMACENAMIENTO
// ==========================================

// Guardar productos en la memoria del navegador
function guardarProductosEnMemoria() {
    try {
        localStorage.setItem('ferreteria_productos', JSON.stringify(productos));
        localStorage.setItem('ferreteria_siguiente_id', siguienteIdProducto.toString());
    } catch (error) {
        console.warn('No se pudieron guardar los productos:', error);
        mostrarMensaje('Error al guardar datos', 'error');
    }
}

// Cargar productos desde la memoria del navegador
function cargarProductosDesdeMemoria() {
    try {
        const productosGuardados = localStorage.getItem('ferreteria_productos');
        const idGuardado = localStorage.getItem('ferreteria_siguiente_id');
        
        if (productosGuardados) {
            const productosParseados = JSON.parse(productosGuardados);
            // Validar que los datos sean correctos
            if (Array.isArray(productosParseados) && productosParseados.length > 0) {
                productos.splice(0, productos.length, ...productosParseados);
                productosFiltrados = [...productos];
                console.log(`📦 ${productos.length} productos cargados desde memoria`);
            }
        }
        
        if (idGuardado) {
            siguienteIdProducto = parseInt(idGuardado) || siguienteIdProducto;
        }
    } catch (error) {
        console.warn('Error al cargar productos:', error);
        mostrarMensaje('Error al cargar datos guardados', 'warning');
    }
}

// ==========================================
// FUNCIONES DE VALIDACIÓN
// ==========================================

// Validar si un email es válido
function esEmailValido(email) {
    const patronEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return patronEmail.test(email);
}

// Validar si un número de teléfono es válido
function esTelefonoValido(telefono) {
    const patronTelefono = /^[\+]?[1-9][\d]{0,15}$/;
    return patronTelefono.test(telefono.replace(/[\s\-\(\)]/g, ''));
}

// Validar si un precio es válido
function esPrecioValido(precio) {
    const numero = parseFloat(precio);
    return !isNaN(numero) && numero > 0;
}

// ==========================================
// FUNCIONES DE FORMATO
// ==========================================

// Formatear precio con símbolo de moneda
function formatearPrecio(precio) {
    return `$${parseFloat(precio).toFixed(2)}`;
}

// Formatear número con separadores de miles
function formatearNumero(numero) {
    return Number(numero).toLocaleString();
}

// Capitalizar primera letra de cada palabra
function capitalizarTexto(texto) {
    return texto.replace(/\w\S*/g, (palabra) => {
        return palabra.charAt(0).toUpperCase() + palabra.substr(1).toLowerCase();
    });
}

// ==========================================
// FUNCIONES DE MANIPULACIÓN DEL DOM
// ==========================================

// Mostrar u ocultar elemento
function alternarVisibilidad(idElemento) {
    const elemento = document.getElementById(idElemento);
    if (elemento) {
        elemento.style.display = elemento.style.display === 'none' ? 'block' : 'none';
    }
}

// Agregar clase a elemento
function agregarClase(idElemento, nombreClase) {
    const elemento = document.getElementById(idElemento);
    if (elemento) {
        elemento.classList.add(nombreClase);
    }
}

// Quitar clase de elemento
function quitarClase(idElemento, nombreClase) {
    const elemento = document.getElementById(idElemento);
    if (elemento) {
        elemento.classList.remove(nombreClase);
    }
}

// ==========================================
// FUNCIONES DE ANIMACIÓN
// ==========================================

// Animar elemento con clase CSS
function animarElemento(elemento, tipoAnimacion) {
    if (elemento) {
        elemento.classList.add(tipoAnimacion);
        elemento.addEventListener('animationend', () => {
            elemento.classList.remove(tipoAnimacion);
        }, { once: true });
    }
}

// Hacer scroll suave a elemento
function scrollSuaveA(elemento) {
    if (elemento) {
        elemento.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// ==========================================
// FUNCIONES DE TEXTO
// ==========================================

// Truncar texto a cierta longitud
function truncarTexto(texto, longitud, sufijo = '...') {
    if (texto.length <= longitud) return texto;
    return texto.substring(0, longitud).trim() + sufijo;
}

// Quitar acentos de texto
function quitarAcentos(texto) {
    return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

// Convertir texto a formato URL amigable
function textoAUrl(texto) {
    return quitarAcentos(texto)
        .toLowerCase()
        .replace(/[^a-z0-9]/g, '-')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '');
}

// ==========================================
// FUNCIONES DE FECHA Y HORA
// ==========================================

// Obtener fecha actual formateada
function obtenerFechaActual() {
    const ahora = new Date();
    return ahora.toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Obtener hora actual formateada
function obtenerHoraActual() {
    const ahora = new Date();
    return ahora.toLocaleTimeString('es-ES', {
        hour: '2-digit',
        minute: '2-digit'
    });
}

// ==========================================
// FUNCIONES DE EVENTOS DEL TECLADO
// ==========================================

// Manejar eventos del teclado globalmente
function configurarEventosTeclado() {
    document.addEventListener('keydown', function(evento) {
        // Cerrar modales con Escape
        if (evento.key === 'Escape') {
            cerrarModal();
            cerrarCarrito();
            cerrarPanelAdministracion();
            cerrarConfirmacion();
        }
        
        // Buscar con Enter
        if (evento.key === 'Enter' && evento.target.id === 'searchInput') {
            evento.preventDefault();
            buscarProductos();
        }
        
        // Abrir panel admin con Ctrl+A
        if (evento.ctrlKey && evento.key === 'a' && !evento.target.matches('input, textarea')) {
            evento.preventDefault();
            abrirPanelAdministracion();
        }
    });
}

// ==========================================
// FUNCIONES DE ANÁLISIS (SIMULADAS)
// ==========================================

// Registrar evento para análisis
function registrarEvento(categoria, accion, etiqueta) {
    console.log(`📊 Evento: ${categoria} - ${accion} - ${etiqueta}`);
    
    // Aquí se podría enviar a un servicio de análisis real
    // Por ejemplo: Google Analytics, Adobe Analytics, etc.
}

// ==========================================
// FUNCIONES DE RENDIMIENTO
// ==========================================

// Medir tiempo de ejecución de una función
function medirTiempo(nombreFuncion, funcion) {
    const inicio = performance.now();
    const resultado = funcion();
    const fin = performance.now();
    console.log(`⏱️ ${nombreFuncion} tardó ${(fin - inicio).toFixed(2)} ms`);
    return resultado;
}

// ==========================================
// FUNCIONES DE CONFIGURACIÓN DE EVENTOS
// ==========================================

// Configurar eventos globales de la aplicación
function configurarEventosGlobales() {
    // Eventos del teclado
    configurarEventosTeclado();
    
    // Eventos de clic para análisis
    document.addEventListener('click', function(evento) {
        // Registrar clics en botones importantes
        if (evento.target.classList.contains('add-to-cart')) {
            const nombreProducto = evento.target.closest('.product-card')?.querySelector('.product-name')?.textContent;
            registrarEvento('Carrito', 'Agregar Producto', nombreProducto);
        }
        
        if (evento.target.classList.contains('category-card')) {
            const categoria = evento.target.dataset.category;
            registrarEvento('Navegación', 'Filtrar Categoría', categoria);
        }
    });
    
    // Evento para cerrar modales al hacer clic fuera
    window.addEventListener('click', function(evento) {
        const modal = document.getElementById('productModal');
        if (evento.target === modal) {
            cerrarModal();
        }
    });
}

// ==========================================
// FUNCIÓN DE INICIALIZACIÓN DE UTILIDADES
// ==========================================

// Inicializar todas las utilidades
function inicializarUtilidades() {
    configurarEventosGlobales();
    console.log('🔧 Utilidades generales inicializadas');
}