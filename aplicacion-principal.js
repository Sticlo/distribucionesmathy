// ==========================================
// ARCHIVO PRINCIPAL - DISTRIBUCIONES MATHY
// ==========================================
// Este archivo coordina todos los módulos de la aplicación

// Variables globales principales
let productos = [...productosIniciales]; // Copiamos los productos iniciales

// ==========================================
// FUNCIÓN DE INICIALIZACIÓN PRINCIPAL
// ==========================================

// Inicializar toda la aplicación cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Iniciando Distribuciones Mathy...');
    
    // Inicializar todos los módulos en orden
    inicializarAplicacion();
});

// Función principal de inicialización
function inicializarAplicacion() {
    try {
        // 1. Cargar datos guardados
        cargarProductosDesdeMemoria();
        
        // 2. Inicializar utilidades generales
        inicializarUtilidades();
        
        // 3. Inicializar carrito de compras
        inicializarCarrito();
        
        // 4. Inicializar visualización de productos
        inicializarVisualizacionProductos();
        
        // 5. Inicializar panel de administración
        inicializarPanelAdmin();
        
        // 6. Configurar navegación y eventos generales
        configurarNavegacionGeneral();
        
        // 7. Mostrar mensaje de bienvenida
        setTimeout(() => {
            console.log('✅ Distribuciones Mathy iniciado correctamente');
            console.log(`📦 ${productos.length} productos disponibles`);
            console.log(`🏪 ${categorias.length} categorías activas`);
            
            // Mostrar mensaje de bienvenida solo la primera vez
            if (!localStorage.getItem('ferreteria_bienvenida_mostrada')) {
                mostrarMensajeBienvenida();
                localStorage.setItem('ferreteria_bienvenida_mostrada', 'true');
            }
        }, 500);
        
    } catch (error) {
        console.error('❌ Error al inicializar la aplicación:', error);
        mostrarMensaje('Error al inicializar la aplicación', 'error');
    }
}

// ==========================================
// CONFIGURACIÓN DE NAVEGACIÓN GENERAL
// ==========================================

// Configurar eventos de navegación y menú
function configurarNavegacionGeneral() {
    // Configurar menú móvil
    const botonMenuMovil = document.getElementById('mobileMenuToggle');
    if (botonMenuMovil) {
        botonMenuMovil.addEventListener('click', alternarMenuMovil);
    }
    
    // Configurar enlaces de navegación suave
    const enlacesNavegacion = document.querySelectorAll('a[href^="#"]');
    enlacesNavegacion.forEach(enlace => {
        enlace.addEventListener('click', function(evento) {
            evento.preventDefault();
            const idSeccion = this.getAttribute('href').substring(1);
            irASeccion(idSeccion);
        });
    });
    
    // Configurar búsqueda con Enter
    const campoBusqueda = document.getElementById('searchInput');
    if (campoBusqueda) {
        campoBusqueda.addEventListener('keypress', function(evento) {
            if (evento.key === 'Enter') {
                evento.preventDefault();
                buscarProductos();
            }
        });
    }
}

// Alternar menú móvil
function alternarMenuMovil() {
    const navegacion = document.querySelector('.nav');
    if (navegacion) {
        navegacion.classList.toggle('active');
    }
}

// ==========================================
// MENSAJES DE BIENVENIDA Y AYUDA
// ==========================================

// Mostrar mensaje de bienvenida para estudiantes
function mostrarMensajeBienvenida() {
    setTimeout(() => {
        const esPrimeraVez = !localStorage.getItem('ferreteria_visitado');
        
        if (esPrimeraVez) {
            const mensaje = `
¡Bienvenido a Distribuciones Mathy! 🛠️

Esta es una tienda virtual educativa para aprender programación.

Características principales:
• 🛒 Carrito de compras funcional
• 🔍 Búsqueda y filtros
• ⚙️ Panel de administración (botón de configuración)
• 📱 Diseño responsive
• 📞 Contacto: 304 675 1224

¿Quieres ver el panel de administración? 
Haz clic en el ícono ⚙️ en la esquina superior derecha.
            `;
            
            alert(mensaje);
            localStorage.setItem('ferreteria_visitado', 'true');
        }
    }, 1000);
}

// Mostrar ayuda sobre el uso de la aplicación
function mostrarAyuda() {
    const ayuda = `
📚 GUÍA DE USO - FERRETECH

🛒 CARRITO DE COMPRAS:
• Hacer clic en "Agregar al Carrito" en cualquier producto
• Ver carrito: clic en el ícono del carrito (🛒)
• Cambiar cantidades: botones + y -
• Eliminar productos: botón "Eliminar"

🔍 BÚSQUEDA Y FILTROS:
• Buscar: escribir en la caja de búsqueda
• Filtrar por categoría: usar el menú desplegable
• Filtrar por precio: seleccionar rango
• Ordenar: por nombre, precio o calificación

⚙️ PANEL DE ADMINISTRACIÓN:
• Crear productos nuevos
• Editar productos existentes
• Eliminar productos
• Ver estadísticas

📱 NAVEGACIÓN:
• Menú: clic en las secciones del header
• Categorías: clic en las tarjetas de categorías
• Productos: clic en "Ver Más" para detalles

🔧 FUNCIONES EDUCATIVAS:
• Todo el código está organizado en módulos
• Comentarios explicativos en español
• Uso de localStorage para persistencia
• Arquitectura modular fácil de entender
    `;
    
    alert(ayuda);
}

// ==========================================
// FUNCIONES DE DEMOSTRACIÓN EDUCATIVA
// ==========================================

// Función para demostrar el CRUD a estudiantes
function demostrarCRUD() {
    const confirmacion = confirm(
        "¿Quieres ver una demostración del sistema CRUD?\n\n" +
        "Esto creará un producto de ejemplo, lo editará y luego lo eliminará."
    );
    
    if (!confirmacion) return;
    
    // Paso 1: Crear producto de demostración
    setTimeout(() => {
        const productoDemo = {
            nombre: "Producto de Demostración",
            categoria: "herramientas",
            precio: "99.99",
            descripcion: "Este es un producto creado para demostrar el sistema CRUD",
            imagen: "🔧",
            calificacion: "5.0",
            reseñas: "1",
            stock: "10",
            esDestacado: true
        };
        
        const nuevoProducto = crearNuevoProducto(productoDemo);
        mostrarMensaje("✅ Paso 1: Producto creado");
        
        // Paso 2: Editar producto
        setTimeout(() => {
            productoDemo.nombre = "Producto Editado";
            productoDemo.precio = "79.99";
            actualizarProductoExistente(nuevoProducto.id, productoDemo);
            mostrarMensaje("✏️ Paso 2: Producto editado");
            
            // Paso 3: Eliminar producto
            setTimeout(() => {
                eliminarProducto(nuevoProducto.id);
                mostrarMensaje("🗑️ Paso 3: Producto eliminado - Demostración completa");
            }, 3000);
            
        }, 3000);
        
    }, 1000);
}

// Función para mostrar información técnica
function mostrarInformacionTecnica() {
    const info = `
🔧 INFORMACIÓN TÉCNICA - FERRETECH

📁 ESTRUCTURA DE ARCHIVOS:
• index.html - Estructura HTML principal
• styles.css - Estilos y diseño responsive
• datos-productos.js - Base de datos local de productos
• manejo-carrito.js - Lógica del carrito de compras
• mostrar-productos.js - Visualización y filtros
• panel-admin.js - Sistema CRUD de administración
• utilidades.js - Funciones de apoyo general
• aplicacion-principal.js - Coordinador principal

💾 ALMACENAMIENTO:
• localStorage para productos
• localStorage para carrito
• Persistencia automática de cambios

🎨 TECNOLOGÍAS USADAS:
• HTML5 semántico
• CSS3 con variables personalizadas
• JavaScript ES6+ modular
• Font Awesome para iconos
• Responsive design sin frameworks

📱 COMPATIBILIDAD:
• Móviles, tablets y desktop
• Navegadores modernos
• Offline después de primera carga
    `;
    
    alert(info);
}

// ==========================================
// FUNCIONES DE DEPURACIÓN
// ==========================================

// Función para limpiar todos los datos (útil para pruebas)
function limpiarTodosLosDatos() {
    const confirmacion = confirm(
        "⚠️ ATENCIÓN\n\n" +
        "Esto eliminará TODOS los datos:\n" +
        "• Todos los productos (volverán a los originales)\n" +
        "• El carrito de compras\n" +
        "• Configuraciones guardadas\n\n" +
        "¿Estás seguro?"
    );
    
    if (confirmacion) {
        // Limpiar localStorage
        localStorage.removeItem('ferreteria_productos');
        localStorage.removeItem('ferreteria_carrito');
        localStorage.removeItem('ferreteria_siguiente_id');
        localStorage.removeItem('ferreteria_bienvenida_mostrada');
        localStorage.removeItem('ferreteria_visitado');
        
        // Recargar página
        location.reload();
    }
}

// Mostrar estadísticas de uso
function mostrarEstadisticasUso() {
    const stats = `
📊 ESTADÍSTICAS DE USO

📦 Productos: ${productos.length}
🛒 Productos en carrito: ${carritoProductos.length}
💰 Total en carrito: $${calcularTotalCarrito().toFixed(2)}
⭐ Productos destacados: ${productos.filter(p => p.esDestacado).length}
📱 Productos con stock bajo: ${productos.filter(p => p.stock < 10).length}

💾 Datos guardados:
• Productos: ${localStorage.getItem('ferreteria_productos') ? 'Sí' : 'No'}
• Carrito: ${localStorage.getItem('ferreteria_carrito') ? 'Sí' : 'No'}

🔧 Próximo ID: ${siguienteIdProducto}
    `;
    
    alert(stats);
}

// ==========================================
// EXPOSICIÓN DE FUNCIONES GLOBALES PARA ESTUDIANTES
// ==========================================

// Hacer funciones disponibles globalmente para que los estudiantes puedan experimentar
window.FerreTech = {
    // Funciones de demostración
    mostrarAyuda,
    demostrarCRUD,
    mostrarInformacionTecnica,
    mostrarEstadisticasUso,
    limpiarTodosLosDatos,
    
    // Funciones principales
    buscarProductoPorId,
    agregarProductoAlCarrito,
    mostrarMensaje,
    
    // Datos
    productos: () => [...productos],
    categorias: () => [...categorias],
    carrito: () => [...carritoProductos]
};

// Mensaje en consola para estudiantes
console.log(`
🎓 FERRETECH - VERSIÓN EDUCATIVA

Para los estudiantes:
• Escribe "FerreTech.mostrarAyuda()" para ver la guía de uso
• Escribe "FerreTech.demostrarCRUD()" para ver una demostración
• Escribe "FerreTech.mostrarInformacionTecnica()" para información técnica

¡Explora y aprende! 📚
`);