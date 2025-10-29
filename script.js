// Datos de productos (simulando una base de datos local)
const productos = [
    // Herramientas
    {
        id: 1,
        nombre: "Taladro Eléctrico Profesional",
        categoria: "herramientas",
        precio: 89.99,
        descripcion: "Taladro eléctrico de alta potencia con múltiples velocidades y mandril de 13mm",
        imagen: "🔨",
        rating: 4.5,
        reviews: 124,
        stock: 15,
        destacado: true
    },
    {
        id: 2,
        nombre: "Martillo de Carpintero",
        categoria: "herramientas",
        precio: 24.99,
        descripcion: "Martillo tradicional con mango de madera y cabeza de acero forjado",
        imagen: "🔨",
        rating: 4.8,
        reviews: 89,
        stock: 25,
        destacado: false
    },
    {
        id: 3,
        nombre: "Juego de Destornilladores",
        categoria: "herramientas",
        precio: 34.99,
        descripcion: "Set completo de 12 destornilladores de diferentes medidas y tipos",
        imagen: "🪛",
        rating: 4.3,
        reviews: 67,
        stock: 20,
        destacado: true
    },
    {
        id: 4,
        nombre: "Sierra Circular",
        categoria: "herramientas",
        precio: 156.50,
        descripcion: "Sierra circular eléctrica para cortes precisos en madera y materiales",
        imagen: "⚙️",
        rating: 4.6,
        reviews: 45,
        stock: 8,
        destacado: false
    },
    {
        id: 5,
        nombre: "Llave Inglesa Ajustable",
        categoria: "herramientas",
        precio: 18.75,
        descripcion: "Llave inglesa ajustable de 10 pulgadas con agarre antideslizante",
        imagen: "🔧",
        rating: 4.4,
        reviews: 156,
        stock: 30,
        destacado: false
    },

    // Materiales
    {
        id: 6,
        nombre: "Cemento Portland",
        categoria: "materiales",
        precio: 12.50,
        descripcion: "Saco de cemento Portland de 50kg para construcción y obras",
        imagen: "🏗️",
        rating: 4.2,
        reviews: 78,
        stock: 100,
        destacado: false
    },
    {
        id: 7,
        nombre: "Ladrillos Rojos",
        categoria: "materiales",
        precio: 0.85,
        descripcion: "Ladrillo rojo tradicional para construcción (precio por unidad)",
        imagen: "🧱",
        rating: 4.0,
        reviews: 234,
        stock: 500,
        destacado: false
    },
    {
        id: 8,
        nombre: "Varillas de Hierro",
        categoria: "materiales",
        precio: 45.00,
        descripcion: "Varilla de hierro corrugado de 12mm x 6m para estructura",
        imagen: "⚡",
        rating: 4.7,
        reviews: 92,
        stock: 50,
        destacado: true
    },

    // Jardín
    {
        id: 9,
        nombre: "Cortacésped Eléctrico",
        categoria: "jardin",
        precio: 299.99,
        descripcion: "Cortacésped eléctrico con bolsa recolectora y múltiples alturas",
        imagen: "🌱",
        rating: 4.5,
        reviews: 56,
        stock: 12,
        destacado: true
    },
    {
        id: 10,
        nombre: "Manguera de Jardín",
        categoria: "jardin",
        precio: 28.50,
        descripcion: "Manguera flexible de 15 metros con boquilla incluida",
        imagen: "🌿",
        rating: 4.1,
        reviews: 143,
        stock: 25,
        destacado: false
    },
    {
        id: 11,
        nombre: "Pala de Jardín",
        categoria: "jardin",
        precio: 15.99,
        descripcion: "Pala resistente con mango ergonómico para jardinería",
        imagen: "🌱",
        rating: 4.3,
        reviews: 87,
        stock: 35,
        destacado: false
    },

    // Pintura
    {
        id: 12,
        nombre: "Pintura Látex Interior",
        categoria: "pintura",
        precio: 32.99,
        descripcion: "Pintura látex lavable para interiores, cubeta de 4 litros",
        imagen: "🎨",
        rating: 4.4,
        reviews: 178,
        stock: 40,
        destacado: false
    },
    {
        id: 13,
        nombre: "Rodillo con Bandeja",
        categoria: "pintura",
        precio: 19.99,
        descripcion: "Kit completo de rodillo profesional con bandeja antiderrame",
        imagen: "🖌️",
        rating: 4.2,
        reviews: 112,
        stock: 22,
        destacado: true
    },
    {
        id: 14,
        nombre: "Brochas Profesionales",
        categoria: "pintura",
        precio: 24.50,
        descripcion: "Set de 5 brochas de diferentes tamaños para acabados precisos",
        imagen: "🖼️",
        rating: 4.6,
        reviews: 95,
        stock: 18,
        destacado: false
    },

    // Eléctrico
    {
        id: 15,
        nombre: "Cable Eléctrico THW",
        categoria: "electrico",
        precio: 2.80,
        descripcion: "Cable eléctrico THW calibre 12 (precio por metro)",
        imagen: "⚡",
        rating: 4.3,
        reviews: 267,
        stock: 1000,
        destacado: false
    },
    {
        id: 16,
        nombre: "Interruptor Simple",
        categoria: "electrico",
        precio: 8.99,
        descripcion: "Interruptor simple con placa incluida, color blanco",
        imagen: "🔌",
        rating: 4.1,
        reviews: 89,
        stock: 75,
        destacado: false
    },
    {
        id: 17,
        nombre: "Multímetro Digital",
        categoria: "electrico",
        precio: 45.99,
        descripcion: "Multímetro digital profesional con múltiples funciones",
        imagen: "📟",
        rating: 4.7,
        reviews: 134,
        stock: 15,
        destacado: true
    },

    // Plomería
    {
        id: 18,
        nombre: "Tubería PVC",
        categoria: "plomeria",
        precio: 8.50,
        descripcion: "Tubería PVC de 4 pulgadas x 3 metros para desagüe",
        imagen: "🔧",
        rating: 4.2,
        reviews: 156,
        stock: 80,
        destacado: false
    },
    {
        id: 19,
        nombre: "Llave de Paso",
        categoria: "plomeria",
        precio: 16.75,
        descripcion: "Llave de paso de 1/2 pulgada con rosca NPT",
        imagen: "🚿",
        rating: 4.5,
        reviews: 98,
        stock: 42,
        destacado: false
    },
    {
        id: 20,
        nombre: "Kit de Conexiones",
        categoria: "plomeria",
        precio: 23.99,
        descripcion: "Kit completo de conexiones y codos para plomería básica",
        imagen: "🔩",
        rating: 4.4,
        reviews: 76,
        stock: 28,
        destacado: true
    }
];

// Variables globales
let carritoItems = [];
let productosFiltrados = [...productos];
let paginaActual = 1;
const productosPorPagina = 9;
let editandoProducto = null;
let siguienteId = Math.max(...productos.map(p => p.id)) + 1;

// Inicialización cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    inicializarTienda();
    configurarEventListeners();
    cargarCarritoDesdeStorage();
    cargarProductosDesdeStorage();
    mostrarProductos();
});

// Función principal de inicialización
function inicializarTienda() {
    // Configurar búsqueda en tiempo real
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', debounce(buscarProductos, 300));
    }

    // Configurar filtros
    const filtros = ['categoryFilter', 'priceFilter', 'sortFilter'];
    filtros.forEach(filtroId => {
        const filtro = document.getElementById(filtroId);
        if (filtro) {
            filtro.addEventListener('change', aplicarFiltros);
        }
    });

    // Configurar categorías
    const categorias = document.querySelectorAll('.category-card');
    categorias.forEach(categoria => {
        categoria.addEventListener('click', function() {
            const cat = this.dataset.category;
            filtrarPorCategoria(cat);
        });
    });
}

// Configurar todos los event listeners
function configurarEventListeners() {
    // Carrito
    const cartIcon = document.getElementById('cartIcon');
    const closeCart = document.getElementById('closeCart');
    const overlay = document.getElementById('overlay');
    const checkoutBtn = document.getElementById('checkoutBtn');

    if (cartIcon) cartIcon.addEventListener('click', toggleCarrito);
    if (closeCart) closeCart.addEventListener('click', cerrarCarrito);
    if (overlay) overlay.addEventListener('click', cerrarModalYCarrito);
    if (checkoutBtn) checkoutBtn.addEventListener('click', procesarCheckout);

    // Modal
    const closeModal = document.getElementById('closeModal');
    if (closeModal) closeModal.addEventListener('click', cerrarModal);

    // Botón cargar más
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) loadMoreBtn.addEventListener('click', cargarMasProductos);

    // Menú móvil
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', toggleMobileMenu);
    }

    // Búsqueda por botón
    const searchBtn = document.getElementById('searchBtn');
    if (searchBtn) searchBtn.addEventListener('click', buscarProductos);

    // Panel de administración
    configurarEventListenersAdmin();
}

// Mostrar productos en el grid
function mostrarProductos(productos = productosFiltrados, limpiar = true) {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    if (limpiar) {
        grid.innerHTML = '';
        paginaActual = 1;
    }

    const inicio = (paginaActual - 1) * productosPorPagina;
    const fin = inicio + productosPorPagina;
    const productosParaMostrar = productos.slice(inicio, fin);

    productosParaMostrar.forEach(producto => {
        const productoHTML = crearElementoProducto(producto);
        grid.appendChild(productoHTML);
    });

    // Mostrar/ocultar botón "Cargar más"
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
        loadMoreBtn.style.display = fin < productos.length ? 'block' : 'none';
    }

    // Animar la aparición de productos
    const nuevosProductos = grid.querySelectorAll('.product-card:not(.fade-in)');
    nuevosProductos.forEach((producto, index) => {
        setTimeout(() => {
            producto.classList.add('fade-in');
        }, index * 100);
    });
}

// Crear elemento HTML de producto
function crearElementoProducto(producto) {
    const productCard = document.createElement('div');
    productCard.className = 'product-card';
    productCard.innerHTML = `
        <div class="product-image">
            <span style="font-size: 4rem;">${producto.imagen}</span>
            ${producto.destacado ? '<div class="product-badge">Destacado</div>' : ''}
        </div>
        <div class="product-info">
            <div class="product-category">${producto.categoria}</div>
            <h3 class="product-name">${producto.nombre}</h3>
            <p class="product-description">${producto.descripcion}</p>
            <div class="product-rating">
                <div class="stars">${generarEstrellas(producto.rating)}</div>
                <span class="rating-text">${producto.rating} (${producto.reviews} reseñas)</span>
            </div>
            <div class="product-price">$${producto.precio.toFixed(2)}</div>
            <div class="product-actions">
                <button class="add-to-cart" onclick="agregarAlCarrito(${producto.id})">
                    <i class="fas fa-cart-plus"></i> Agregar
                </button>
                <button class="view-details" onclick="verDetalles(${producto.id})">
                    <i class="fas fa-eye"></i>
                </button>
            </div>
        </div>
    `;
    return productCard;
}

// Generar estrellas para rating
function generarEstrellas(rating) {
    const estrellasCompletas = Math.floor(rating);
    const mediaEstrella = rating % 1 >= 0.5;
    let estrellas = '';

    for (let i = 0; i < estrellasCompletas; i++) {
        estrellas += '<i class="fas fa-star"></i>';
    }

    if (mediaEstrella) {
        estrellas += '<i class="fas fa-star-half-alt"></i>';
    }

    const estrellasVacias = 5 - estrellasCompletas - (mediaEstrella ? 1 : 0);
    for (let i = 0; i < estrellasVacias; i++) {
        estrellas += '<i class="far fa-star"></i>';
    }

    return estrellas;
}

// Buscar productos
function buscarProductos() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    
    if (searchTerm.trim() === '') {
        productosFiltrados = [...productos];
    } else {
        productosFiltrados = productos.filter(producto =>
            producto.nombre.toLowerCase().includes(searchTerm) ||
            producto.descripcion.toLowerCase().includes(searchTerm) ||
            producto.categoria.toLowerCase().includes(searchTerm)
        );
    }
    
    aplicarFiltros();
}

// Aplicar filtros
function aplicarFiltros() {
    let productosParaFiltrar = [...productos];
    
    // Filtro de búsqueda
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    if (searchTerm.trim() !== '') {
        productosParaFiltrar = productosParaFiltrar.filter(producto =>
            producto.nombre.toLowerCase().includes(searchTerm) ||
            producto.descripcion.toLowerCase().includes(searchTerm) ||
            producto.categoria.toLowerCase().includes(searchTerm)
        );
    }

    // Filtro de categoría
    const categoriaFiltro = document.getElementById('categoryFilter').value;
    if (categoriaFiltro) {
        productosParaFiltrar = productosParaFiltrar.filter(producto => 
            producto.categoria === categoriaFiltro
        );
    }

    // Filtro de precio
    const precioFiltro = document.getElementById('priceFilter').value;
    if (precioFiltro) {
        productosParaFiltrar = productosParaFiltrar.filter(producto => {
            if (precioFiltro === '0-50') return producto.precio <= 50;
            if (precioFiltro === '50-100') return producto.precio > 50 && producto.precio <= 100;
            if (precioFiltro === '100-200') return producto.precio > 100 && producto.precio <= 200;
            if (precioFiltro === '200+') return producto.precio > 200;
            return true;
        });
    }

    // Ordenamiento
    const sortFiltro = document.getElementById('sortFilter').value;
    switch (sortFiltro) {
        case 'name':
            productosParaFiltrar.sort((a, b) => a.nombre.localeCompare(b.nombre));
            break;
        case 'price-low':
            productosParaFiltrar.sort((a, b) => a.precio - b.precio);
            break;
        case 'price-high':
            productosParaFiltrar.sort((a, b) => b.precio - a.precio);
            break;
        case 'rating':
            productosParaFiltrar.sort((a, b) => b.rating - a.rating);
            break;
    }

    productosFiltrados = productosParaFiltrar;
    mostrarProductos();
}

// Filtrar por categoría
function filtrarPorCategoria(categoria) {
    document.getElementById('categoryFilter').value = categoria;
    aplicarFiltros();
    scrollToSection('productos');
}

// Cargar más productos
function cargarMasProductos() {
    paginaActual++;
    mostrarProductos(productosFiltrados, false);
}

// Funciones del carrito
function agregarAlCarrito(productoId) {
    const producto = productos.find(p => p.id === productoId);
    if (!producto) return;

    const itemExistente = carritoItems.find(item => item.id === productoId);
    
    if (itemExistente) {
        itemExistente.cantidad++;
    } else {
        carritoItems.push({
            ...producto,
            cantidad: 1
        });
    }

    actualizarCarrito();
    guardarCarritoEnStorage();
    mostrarToast(`${producto.nombre} agregado al carrito`);
}

function eliminarDelCarrito(productoId) {
    carritoItems = carritoItems.filter(item => item.id !== productoId);
    actualizarCarrito();
    guardarCarritoEnStorage();
}

function cambiarCantidad(productoId, nuevaCantidad) {
    if (nuevaCantidad <= 0) {
        eliminarDelCarrito(productoId);
        return;
    }

    const item = carritoItems.find(item => item.id === productoId);
    if (item) {
        item.cantidad = nuevaCantidad;
        actualizarCarrito();
        guardarCarritoEnStorage();
    }
}

function actualizarCarrito() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');

    // Actualizar contador
    const totalItems = carritoItems.reduce((sum, item) => sum + item.cantidad, 0);
    if (cartCount) cartCount.textContent = totalItems;

    // Actualizar lista de items
    if (cartItems) {
        cartItems.innerHTML = '';
        
        if (carritoItems.length === 0) {
            cartItems.innerHTML = '<div style="text-align: center; padding: 2rem; color: var(--text-light);">Tu carrito está vacío</div>';
        } else {
            carritoItems.forEach(item => {
                const cartItem = document.createElement('div');
                cartItem.className = 'cart-item';
                cartItem.innerHTML = `
                    <div class="cart-item-image">
                        <span>${item.imagen}</span>
                    </div>
                    <div class="cart-item-info">
                        <div class="cart-item-name">${item.nombre}</div>
                        <div class="cart-item-price">$${item.precio.toFixed(2)}</div>
                        <div class="cart-item-controls">
                            <button class="quantity-btn" onclick="cambiarCantidad(${item.id}, ${item.cantidad - 1})">-</button>
                            <span class="quantity">${item.cantidad}</span>
                            <button class="quantity-btn" onclick="cambiarCantidad(${item.id}, ${item.cantidad + 1})">+</button>
                            <button class="remove-item" onclick="eliminarDelCarrito(${item.id})">Eliminar</button>
                        </div>
                    </div>
                `;
                cartItems.appendChild(cartItem);
            });
        }
    }

    // Actualizar total
    const total = carritoItems.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
    if (cartTotal) cartTotal.textContent = total.toFixed(2);
}

function toggleCarrito() {
    const cartSidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('overlay');
    
    if (cartSidebar && overlay) {
        cartSidebar.classList.toggle('active');
        overlay.classList.toggle('active');
    }
}

function cerrarCarrito() {
    const cartSidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('overlay');
    
    if (cartSidebar && overlay) {
        cartSidebar.classList.remove('active');
        overlay.classList.remove('active');
    }
}

function procesarCheckout() {
    if (carritoItems.length === 0) {
        mostrarToast('Tu carrito está vacío');
        return;
    }

    const total = carritoItems.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
    
    // Simular proceso de checkout
    mostrarToast('Redirigiendo al sistema de pago...');
    
    setTimeout(() => {
        if (confirm(`¿Confirmar compra por $${total.toFixed(2)}?`)) {
            carritoItems = [];
            actualizarCarrito();
            guardarCarritoEnStorage();
            cerrarCarrito();
            mostrarToast('¡Compra realizada con éxito!');
        }
    }, 1000);
}

// Funciones del modal
function verDetalles(productoId) {
    const producto = productos.find(p => p.id === productoId);
    if (!producto) return;

    const modal = document.getElementById('productModal');
    const modalBody = document.getElementById('modalBody');
    
    if (modal && modalBody) {
        modalBody.innerHTML = `
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; align-items: start;">
                <div style="text-align: center; padding: 2rem; background: var(--background-color); border-radius: var(--border-radius);">
                    <span style="font-size: 8rem;">${producto.imagen}</span>
                    ${producto.destacado ? '<div style="background: var(--secondary-color); color: white; padding: 0.5rem; border-radius: var(--border-radius); margin-top: 1rem;">Producto Destacado</div>' : ''}
                </div>
                <div>
                    <div style="color: var(--text-light); font-size: 0.875rem; text-transform: uppercase; margin-bottom: 0.5rem;">${producto.categoria}</div>
                    <h2 style="color: var(--primary-color); margin-bottom: 1rem;">${producto.nombre}</h2>
                    <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1rem;">
                        <div style="color: var(--accent-color);">${generarEstrellas(producto.rating)}</div>
                        <span style="color: var(--text-light);">${producto.rating} (${producto.reviews} reseñas)</span>
                    </div>
                    <p style="color: var(--text-light); line-height: 1.6; margin-bottom: 1.5rem;">${producto.descripcion}</p>
                    <div style="font-size: 1.5rem; font-weight: bold; color: var(--secondary-color); margin-bottom: 1rem;">$${producto.precio.toFixed(2)}</div>
                    <div style="color: var(--text-light); margin-bottom: 1.5rem;">
                        <i class="fas fa-box"></i> Stock disponible: ${producto.stock} unidades
                    </div>
                    <button class="btn-primary" onclick="agregarAlCarrito(${producto.id}); cerrarModal();" style="width: 100%;">
                        <i class="fas fa-cart-plus"></i> Agregar al Carrito
                    </button>
                </div>
            </div>
        `;
        
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function cerrarModal() {
    const modal = document.getElementById('productModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

function cerrarModalYCarrito() {
    cerrarModal();
    cerrarCarrito();
}

// Funciones de utilidad
function mostrarToast(mensaje) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    
    if (toast && toastMessage) {
        toastMessage.textContent = mensaje;
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function toggleMobileMenu() {
    const nav = document.querySelector('.nav');
    if (nav) {
        nav.classList.toggle('active');
    }
}

// Persistencia del carrito
function guardarCarritoEnStorage() {
    localStorage.setItem('ferreteria_carrito', JSON.stringify(carritoItems));
}

function cargarCarritoDesdeStorage() {
    const carritoGuardado = localStorage.getItem('ferreteria_carrito');
    if (carritoGuardado) {
        carritoItems = JSON.parse(carritoGuardado);
        actualizarCarrito();
    }
}

// Manejo de eventos del teclado
document.addEventListener('keydown', function(e) {
    // Escapar cierra modales
    if (e.key === 'Escape') {
        cerrarModal();
        cerrarCarrito();
    }
    
    // Enter en búsqueda
    if (e.key === 'Enter' && e.target.id === 'searchInput') {
        e.preventDefault();
        buscarProductos();
    }
});

// Funciones adicionales de mejora de UX
function animarElemento(elemento, animacion) {
    elemento.classList.add(animacion);
    elemento.addEventListener('animationend', () => {
        elemento.classList.remove(animacion);
    }, { once: true });
}

// Lazy loading de imágenes (si se implementan imágenes reales)
function setupLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('loading');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// Simulación de carga de datos
function simularCargaDatos() {
    const grid = document.getElementById('productsGrid');
    if (grid) {
        grid.innerHTML = '<div class="loading">Cargando productos...</div>';
        
        setTimeout(() => {
            mostrarProductos();
        }, 1000);
    }
}

// Funciones de analytics simuladas
function trackEvent(categoria, accion, etiqueta) {
    console.log(`Analytics: ${categoria} - ${accion} - ${etiqueta}`);
}

// Event listeners para analytics
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('add-to-cart')) {
        trackEvent('Carrito', 'Agregar Producto', e.target.closest('.product-card').querySelector('.product-name').textContent);
    }
    
    if (e.target.classList.contains('category-card')) {
        trackEvent('Navegación', 'Filtrar Categoría', e.target.dataset.category);
    }
});

// Inicialización final
console.log('🛠️ FerreTech - Sistema de tienda virtual iniciado correctamente');
console.log(`📦 ${productos.length} productos cargados`);
console.log('🛒 Carrito funcional');

// ==========================================
// FUNCIONALIDAD CRUD - PANEL DE ADMINISTRACIÓN
// ==========================================

// Configurar event listeners para administración
function configurarEventListenersAdmin() {
    // Botón de administración
    const adminBtn = document.getElementById('adminBtn');
    const closeAdmin = document.getElementById('closeAdmin');
    const adminPanel = document.getElementById('adminPanel');

    if (adminBtn) adminBtn.addEventListener('click', abrirPanelAdmin);
    if (closeAdmin) closeAdmin.addEventListener('click', cerrarPanelAdmin);
    if (adminPanel) {
        adminPanel.addEventListener('click', function(e) {
            if (e.target === adminPanel) cerrarPanelAdmin();
        });
    }

    // Tabs del panel de administración
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tab = this.dataset.tab;
            cambiarTab(tab);
        });
    });

    // Búsqueda en admin
    const adminSearchInput = document.getElementById('adminSearchInput');
    const adminCategoryFilter = document.getElementById('adminCategoryFilter');
    
    if (adminSearchInput) {
        adminSearchInput.addEventListener('input', debounce(filtrarProductosAdmin, 300));
    }
    if (adminCategoryFilter) {
        adminCategoryFilter.addEventListener('change', filtrarProductosAdmin);
    }

    // Formulario de producto
    const productForm = document.getElementById('productForm');
    const cancelEdit = document.getElementById('cancelEdit');
    
    if (productForm) productForm.addEventListener('submit', manejarFormularioProducto);
    if (cancelEdit) cancelEdit.addEventListener('click', cancelarEdicion);

    // Modal de confirmación
    const confirmAction = document.getElementById('confirmAction');
    const cancelAction = document.getElementById('cancelAction');
    
    if (confirmAction) confirmAction.addEventListener('click', ejecutarAccionConfirmada);
    if (cancelAction) cancelAction.addEventListener('click', cerrarModalConfirmacion);
}

// Abrir panel de administración
function abrirPanelAdmin() {
    const adminPanel = document.getElementById('adminPanel');
    if (adminPanel) {
        adminPanel.classList.add('active');
        document.body.style.overflow = 'hidden';
        cargarTablaProductos();
        actualizarEstadisticas();
    }
}

// Cerrar panel de administración
function cerrarPanelAdmin() {
    const adminPanel = document.getElementById('adminPanel');
    if (adminPanel) {
        adminPanel.classList.remove('active');
        document.body.style.overflow = 'auto';
        cancelarEdicion();
    }
}

// Cambiar tab del panel de administración
function cambiarTab(tabName) {
    // Actualizar botones de tab
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabBtns.forEach(btn => btn.classList.remove('active'));
    tabContents.forEach(content => content.classList.remove('active'));
    
    const activeBtn = document.querySelector(`[data-tab="${tabName}"]`);
    const activeContent = document.getElementById(`tab-${tabName}`);
    
    if (activeBtn) activeBtn.classList.add('active');
    if (activeContent) activeContent.classList.add('active');
    
    // Cargar contenido específico del tab
    switch (tabName) {
        case 'productos':
            cargarTablaProductos();
            break;
        case 'agregar':
            // El formulario ya está cargado
            break;
        case 'estadisticas':
            actualizarEstadisticas();
            break;
    }
}

// Cargar tabla de productos en el panel de administración
function cargarTablaProductos() {
    const tbody = document.getElementById('productsTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    const productosParaMostrar = obtenerProductosFiltradosAdmin();
    
    productosParaMostrar.forEach(producto => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${producto.id}</td>
            <td>
                <div class="product-name-cell">
                    <span class="product-icon">${producto.imagen}</span>
                    <div>
                        <div class="product-name">${producto.nombre}</div>
                        <div class="product-description">${producto.descripcion}</div>
                    </div>
                </div>
            </td>
            <td><span class="category-badge">${producto.categoria}</span></td>
            <td class="price-cell">$${producto.precio.toFixed(2)}</td>
            <td class="stock-cell ${producto.stock < 10 ? 'low-stock' : ''}">${producto.stock}</td>
            <td class="rating-cell">
                <span class="rating-stars">${generarEstrellas(producto.rating)}</span>
                <span class="rating-text">${producto.rating}</span>
            </td>
            <td class="actions-cell">
                <button class="action-btn edit-btn" onclick="editarProducto(${producto.id})" title="Editar">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="action-btn delete-btn" onclick="confirmarEliminarProducto(${producto.id})" title="Eliminar">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Filtrar productos en el panel de administración
function obtenerProductosFiltradosAdmin() {
    const searchTerm = document.getElementById('adminSearchInput')?.value.toLowerCase() || '';
    const categoryFilter = document.getElementById('adminCategoryFilter')?.value || '';
    
    return productos.filter(producto => {
        const matchesSearch = !searchTerm || 
            producto.nombre.toLowerCase().includes(searchTerm) ||
            producto.descripcion.toLowerCase().includes(searchTerm);
        
        const matchesCategory = !categoryFilter || producto.categoria === categoryFilter;
        
        return matchesSearch && matchesCategory;
    });
}

function filtrarProductosAdmin() {
    cargarTablaProductos();
}

// CRUD: CREATE - Crear producto
function crearProducto(datosProducto) {
    const nuevoProducto = {
        id: siguienteId++,
        nombre: datosProducto.nombre,
        categoria: datosProducto.categoria,
        precio: parseFloat(datosProducto.precio),
        descripcion: datosProducto.descripcion,
        imagen: datosProducto.imagen || '📦',
        rating: parseFloat(datosProducto.rating) || 4.0,
        reviews: parseInt(datosProducto.reviews) || 0,
        stock: parseInt(datosProducto.stock),
        destacado: datosProducto.destacado || false
    };
    
    productos.push(nuevoProducto);
    guardarProductosEnStorage();
    actualizarVistaProductos();
    mostrarToast(`Producto "${nuevoProducto.nombre}" creado exitosamente`);
    
    return nuevoProducto;
}

// CRUD: UPDATE - Actualizar producto
function actualizarProducto(id, datosProducto) {
    const index = productos.findIndex(p => p.id === id);
    if (index === -1) {
        mostrarToast('Producto no encontrado', 'error');
        return null;
    }
    
    productos[index] = {
        ...productos[index],
        nombre: datosProducto.nombre,
        categoria: datosProducto.categoria,
        precio: parseFloat(datosProducto.precio),
        descripcion: datosProducto.descripcion,
        imagen: datosProducto.imagen || productos[index].imagen,
        rating: parseFloat(datosProducto.rating) || productos[index].rating,
        reviews: parseInt(datosProducto.reviews) || productos[index].reviews,
        stock: parseInt(datosProducto.stock),
        destacado: datosProducto.destacado || false
    };
    
    guardarProductosEnStorage();
    actualizarVistaProductos();
    mostrarToast(`Producto "${productos[index].nombre}" actualizado exitosamente`);
    
    return productos[index];
}

// CRUD: DELETE - Eliminar producto
function eliminarProducto(id) {
    const index = productos.findIndex(p => p.id === id);
    if (index === -1) {
        mostrarToast('Producto no encontrado', 'error');
        return false;
    }
    
    const productoEliminado = productos[index];
    productos.splice(index, 1);
    
    // Eliminar del carrito si existe
    carritoItems = carritoItems.filter(item => item.id !== id);
    actualizarCarrito();
    
    guardarProductosEnStorage();
    guardarCarritoEnStorage();
    actualizarVistaProductos();
    mostrarToast(`Producto "${productoEliminado.nombre}" eliminado exitosamente`);
    
    return true;
}

// Manejar formulario de producto (crear/editar)
function manejarFormularioProducto(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const datosProducto = {
        nombre: document.getElementById('productName').value.trim(),
        categoria: document.getElementById('productCategory').value,
        precio: document.getElementById('productPrice').value,
        descripcion: document.getElementById('productDescription').value.trim(),
        imagen: document.getElementById('productIcon').value.trim(),
        rating: document.getElementById('productRating').value,
        reviews: document.getElementById('productReviews').value,
        stock: document.getElementById('productStock').value,
        destacado: document.getElementById('productFeatured').checked
    };
    
    // Validaciones
    if (!datosProducto.nombre || !datosProducto.categoria || !datosProducto.precio || 
        !datosProducto.descripcion || !datosProducto.stock) {
        mostrarToast('Por favor, completa todos los campos obligatorios', 'error');
        return;
    }
    
    if (parseFloat(datosProducto.precio) <= 0) {
        mostrarToast('El precio debe ser mayor a 0', 'error');
        return;
    }
    
    if (parseInt(datosProducto.stock) < 0) {
        mostrarToast('El stock no puede ser negativo', 'error');
        return;
    }
    
    if (editandoProducto) {
        // Actualizar producto existente
        actualizarProducto(editandoProducto.id, datosProducto);
    } else {
        // Crear nuevo producto
        crearProducto(datosProducto);
    }
    
    // Limpiar formulario y cambiar a tab de productos
    limpiarFormularioProducto();
    cambiarTab('productos');
}

// Editar producto
function editarProducto(id) {
    const producto = productos.find(p => p.id === id);
    if (!producto) {
        mostrarToast('Producto no encontrado', 'error');
        return;
    }
    
    editandoProducto = producto;
    
    // Llenar formulario con datos del producto
    document.getElementById('productName').value = producto.nombre;
    document.getElementById('productCategory').value = producto.categoria;
    document.getElementById('productPrice').value = producto.precio;
    document.getElementById('productDescription').value = producto.descripcion;
    document.getElementById('productIcon').value = producto.imagen;
    document.getElementById('productRating').value = producto.rating;
    document.getElementById('productReviews').value = producto.reviews;
    document.getElementById('productStock').value = producto.stock;
    document.getElementById('productFeatured').checked = producto.destacado;
    
    // Cambiar texto del botón
    const submitBtn = document.getElementById('formSubmitText');
    if (submitBtn) submitBtn.textContent = 'Actualizar Producto';
    
    // Cambiar a tab de agregar/editar
    cambiarTab('agregar');
    
    mostrarToast(`Editando producto: ${producto.nombre}`);
}

// Confirmar eliminación de producto
function confirmarEliminarProducto(id) {
    const producto = productos.find(p => p.id === id);
    if (!producto) return;
    
    mostrarModalConfirmacion(
        '¿Eliminar Producto?',
        `¿Estás seguro de que deseas eliminar "${producto.nombre}"? Esta acción no se puede deshacer.`,
        () => eliminarProducto(id)
    );
}

// Cancelar edición
function cancelarEdicion() {
    editandoProducto = null;
    limpiarFormularioProducto();
    
    const submitBtn = document.getElementById('formSubmitText');
    if (submitBtn) submitBtn.textContent = 'Agregar Producto';
}

// Limpiar formulario de producto
function limpiarFormularioProducto() {
    const form = document.getElementById('productForm');
    if (form) {
        form.reset();
        document.getElementById('productRating').value = '4.0';
        document.getElementById('productReviews').value = '0';
    }
}

// Actualizar vista de productos después de cambios
function actualizarVistaProductos() {
    productosFiltrados = [...productos];
    aplicarFiltros();
    cargarTablaProductos();
    actualizarEstadisticas();
}

// Actualizar estadísticas
function actualizarEstadisticas() {
    // Estadísticas generales
    const totalProducts = document.getElementById('totalProducts');
    const featuredProducts = document.getElementById('featuredProducts');
    const totalStock = document.getElementById('totalStock');
    const averagePrice = document.getElementById('averagePrice');
    
    if (totalProducts) totalProducts.textContent = productos.length;
    if (featuredProducts) featuredProducts.textContent = productos.filter(p => p.destacado).length;
    if (totalStock) totalStock.textContent = productos.reduce((sum, p) => sum + p.stock, 0);
    if (averagePrice) {
        const avg = productos.reduce((sum, p) => sum + p.precio, 0) / productos.length || 0;
        averagePrice.textContent = `$${avg.toFixed(2)}`;
    }
    
    // Estadísticas por categoría
    const categoryStats = document.getElementById('categoryStats');
    if (categoryStats) {
        const categorias = {};
        productos.forEach(producto => {
            categorias[producto.categoria] = (categorias[producto.categoria] || 0) + 1;
        });
        
        categoryStats.innerHTML = '';
        Object.entries(categorias).forEach(([categoria, cantidad]) => {
            const statDiv = document.createElement('div');
            statDiv.className = 'category-stat';
            statDiv.innerHTML = `
                <div class="category-stat-number">${cantidad}</div>
                <div class="category-stat-name">${categoria}</div>
            `;
            categoryStats.appendChild(statDiv);
        });
    }
}

// Modal de confirmación
let accionConfirmada = null;

function mostrarModalConfirmacion(titulo, mensaje, callback) {
    const modal = document.getElementById('confirmationModal');
    const title = document.getElementById('confirmationTitle');
    const message = document.getElementById('confirmationMessage');
    
    if (modal && title && message) {
        title.textContent = titulo;
        message.textContent = mensaje;
        accionConfirmada = callback;
        modal.classList.add('active');
    }
}

function ejecutarAccionConfirmada() {
    if (accionConfirmada) {
        accionConfirmada();
        accionConfirmada = null;
    }
    cerrarModalConfirmacion();
}

function cerrarModalConfirmacion() {
    const modal = document.getElementById('confirmationModal');
    if (modal) {
        modal.classList.remove('active');
        accionConfirmada = null;
    }
}

// Persistencia de productos
function guardarProductosEnStorage() {
    localStorage.setItem('ferreteria_productos', JSON.stringify(productos));
    localStorage.setItem('ferreteria_siguiente_id', siguienteId.toString());
}

function cargarProductosDesdeStorage() {
    const productosGuardados = localStorage.getItem('ferreteria_productos');
    const siguienteIdGuardado = localStorage.getItem('ferreteria_siguiente_id');
    
    if (productosGuardados) {
        try {
            const productosParseados = JSON.parse(productosGuardados);
            // Validar que los productos tengan la estructura correcta
            if (Array.isArray(productosParseados) && productosParseados.length > 0) {
                productos.splice(0, productos.length, ...productosParseados);
                productosFiltrados = [...productos];
            }
        } catch (error) {
            console.warn('Error al cargar productos del storage:', error);
        }
    }
    
    if (siguienteIdGuardado) {
        siguienteId = parseInt(siguienteIdGuardado) || siguienteId;
    }
}

// Exportar/Importar datos
function exportarDatos() {
    const datos = {
        productos: productos,
        timestamp: new Date().toISOString(),
        version: '1.0'
    };
    
    const dataStr = JSON.stringify(datos, null, 2);
    const dataBlob = new Blob([dataStr], {type: 'application/json'});
    
    const link = document.createElement('a');
    link.href = URL.createObjectURL(dataBlob);
    link.download = `ferreteria_productos_${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    
    mostrarToast('Datos exportados exitosamente');
}

function importarDatos(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const datos = JSON.parse(e.target.result);
            
            if (datos.productos && Array.isArray(datos.productos)) {
                if (confirm('¿Deseas reemplazar todos los productos actuales con los datos importados?')) {
                    productos.splice(0, productos.length, ...datos.productos);
                    siguienteId = Math.max(...productos.map(p => p.id)) + 1;
                    guardarProductosEnStorage();
                    actualizarVistaProductos();
                    mostrarToast('Datos importados exitosamente');
                }
            } else {
                mostrarToast('Formato de archivo inválido', 'error');
            }
        } catch (error) {
            mostrarToast('Error al leer el archivo', 'error');
        }
    };
    reader.readAsText(file);
}

// Mejorar función de mostrar toast para incluir tipos
function mostrarToast(mensaje, tipo = 'success') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    
    if (toast && toastMessage) {
        toastMessage.textContent = mensaje;
        
        // Cambiar color según tipo
        toast.style.background = tipo === 'error' ? '#e74c3c' : '#27ae60';
        
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }
}
