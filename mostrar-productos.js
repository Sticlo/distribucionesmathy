// ==========================================
// MOSTRAR PRODUCTOS EN LA TIENDA
// ==========================================
// Este archivo se encarga de mostrar los productos en la página

// Variables para mostrar productos
let productosFiltrados = [];
let paginaActual = 1;
const productosPorPagina = 9;

// ==========================================
// FUNCIONES PRINCIPALES
// ==========================================

// Mostrar todos los productos en el grid
function mostrarProductosEnPagina(productos = productosFiltrados, limpiarGrid = true) {
    const contenedorProductos = document.getElementById('productsGrid');
    if (!contenedorProductos) return;

    // Limpiar el grid si es necesario
    if (limpiarGrid) {
        contenedorProductos.innerHTML = '';
        paginaActual = 1;
    }

    // Calcular qué productos mostrar
    const inicio = (paginaActual - 1) * productosPorPagina;
    const fin = inicio + productosPorPagina;
    const productosParaMostrar = productos.slice(inicio, fin);

    // Crear y agregar cada producto
    productosParaMostrar.forEach(producto => {
        const tarjetaProducto = crearTarjetaProducto(producto);
        contenedorProductos.appendChild(tarjetaProducto);
    });

    // Controlar el botón "Cargar más"
    controlarBotonCargarMas(productos, fin);

    // Agregar animaciones
    animarProductosNuevos(contenedorProductos);
}

// Crear la tarjeta HTML de un producto
function crearTarjetaProducto(producto) {
    const tarjeta = document.createElement('div');
    tarjeta.className = 'product-card';
    
    // Determinar si el producto está agotado o tiene poco stock
    const stockClasses = producto.stock === 0 ? 'out-of-stock' : 
                        producto.stock < 10 ? 'low-stock' : '';
    
    tarjeta.innerHTML = `
        <div class="product-image">
            <img src="${producto.imagen}" 
                 alt="${producto.nombre}" 
                 onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
                 style="width: 100%; height: 150px; object-fit: contain; border-radius: 8px;">
            <div class="emoji-fallback" style="display: none; font-size: 4rem; align-items: center; justify-content: center; height: 150px;">
                ${producto.imagenFallback || producto.imagen}
            </div>
            ${producto.esDestacado ? '<div class="product-badge">⭐ Destacado</div>' : ''}
            ${producto.stock === 0 ? '<div class="product-badge out-of-stock-badge">Agotado</div>' : ''}
        </div>
        <div class="product-info">
            <div class="product-category">${obtenerNombreCategoria(producto.categoria)}</div>
            <h3 class="product-name">${producto.nombre}</h3>
            <p class="product-description">${producto.descripcion}</p>
            <div class="product-rating">
                <div class="stars">${crearEstrellas(producto.calificacion)}</div>
                <span class="rating-text">${producto.calificacion} (${formatearNumeroReseñas(producto.reseñas)})</span>
            </div>
            <div class="product-price">$${producto.precio.toFixed(2)}</div>
            <div class="product-stock ${stockClasses}">
                ${obtenerTextoStock(producto.stock)}
            </div>
            <div class="product-actions">
                <button class="add-to-cart ${producto.stock === 0 ? 'disabled' : ''}" 
                        onclick="agregarProductoAlCarrito(${producto.id})"
                        ${producto.stock === 0 ? 'disabled' : ''}>
                    <i class="fas fa-cart-plus"></i> ${producto.stock === 0 ? 'Agotado' : 'Agregar al Carrito'}
                </button>
                <button class="view-details" onclick="mostrarDetallesProducto(${producto.id})">
                    <i class="fas fa-eye"></i> Ver Más
                </button>
            </div>
        </div>
    `;
    
    return tarjeta;
}

// Crear las estrellas de calificación
function crearEstrellas(calificacion) {
    const estrellasCompletas = Math.floor(calificacion);
    const mediaEstrella = calificacion % 1 >= 0.5;
    let estrellas = '';

    // Estrellas completas
    for (let i = 0; i < estrellasCompletas; i++) {
        estrellas += '<i class="fas fa-star"></i>';
    }

    // Media estrella si es necesario
    if (mediaEstrella) {
        estrellas += '<i class="fas fa-star-half-alt"></i>';
    }

    // Estrellas vacías
    const estrellasVacias = 5 - estrellasCompletas - (mediaEstrella ? 1 : 0);
    for (let i = 0; i < estrellasVacias; i++) {
        estrellas += '<i class="far fa-star"></i>';
    }

    return estrellas;
}

// ==========================================
// FUNCIONES DE BÚSQUEDA Y FILTROS
// ==========================================

// Buscar productos por texto
function buscarProductos() {
    const textoBusqueda = document.getElementById('searchInput').value.toLowerCase().trim();
    
    if (textoBusqueda === '') {
        productosFiltrados = [...productos];
    } else {
        productosFiltrados = productos.filter(producto =>
            producto.nombre.toLowerCase().includes(textoBusqueda) ||
            producto.descripcion.toLowerCase().includes(textoBusqueda) ||
            producto.categoria.toLowerCase().includes(textoBusqueda)
        );
    }
    
    aplicarTodosFiltros();
}

// Aplicar todos los filtros activos
function aplicarTodosFiltros() {
    let productosParaFiltrar = [...productos];
    
    // Filtro de búsqueda
    const textoBusqueda = document.getElementById('searchInput').value.toLowerCase().trim();
    if (textoBusqueda !== '') {
        productosParaFiltrar = productosParaFiltrar.filter(producto =>
            producto.nombre.toLowerCase().includes(textoBusqueda) ||
            producto.descripcion.toLowerCase().includes(textoBusqueda) ||
            producto.categoria.toLowerCase().includes(textoBusqueda)
        );
    }

    // Filtro de categoría
    const categoriaSeleccionada = document.getElementById('categoryFilter').value;
    if (categoriaSeleccionada) {
        productosParaFiltrar = productosParaFiltrar.filter(producto => 
            producto.categoria === categoriaSeleccionada
        );
    }

    // Filtro de precio
    const rangoPrecios = document.getElementById('priceFilter').value;
    if (rangoPrecios) {
        productosParaFiltrar = productosParaFiltrar.filter(producto => {
            switch (rangoPrecios) {
                case '0-50': return producto.precio <= 50;
                case '50-100': return producto.precio > 50 && producto.precio <= 100;
                case '100-200': return producto.precio > 100 && producto.precio <= 200;
                case '200+': return producto.precio > 200;
                default: return true;
            }
        });
    }

    // Ordenamiento
    const tipoOrden = document.getElementById('sortFilter').value;
    switch (tipoOrden) {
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
            productosParaFiltrar.sort((a, b) => b.calificacion - a.calificacion);
            break;
    }

    productosFiltrados = productosParaFiltrar;
    mostrarProductosEnPagina();
    mostrarResultadosBusqueda();
}

// Filtrar por categoría específica
function filtrarPorCategoria(categoria) {
    document.getElementById('categoryFilter').value = categoria;
    aplicarTodosFiltros();
    irASeccion('productos');
}

// ==========================================
// FUNCIONES DE PAGINACIÓN
// ==========================================

// Cargar más productos
function cargarMasProductos() {
    paginaActual++;
    mostrarProductosEnPagina(productosFiltrados, false);
}

// Controlar la visibilidad del botón "Cargar más"
function controlarBotonCargarMas(productos, productosYaMostrados) {
    const botonCargarMas = document.getElementById('loadMoreBtn');
    if (botonCargarMas) {
        if (productosYaMostrados < productos.length) {
            botonCargarMas.style.display = 'block';
            botonCargarMas.textContent = `Cargar Más (${productos.length - productosYaMostrados} restantes)`;
        } else {
            botonCargarMas.style.display = 'none';
        }
    }
}

// ==========================================
// FUNCIONES DE VISTA DE DETALLES
// ==========================================

// Mostrar detalles de un producto en modal
function mostrarDetallesProducto(idProducto) {
    const producto = buscarProductoPorId(idProducto);
    if (!producto) {
        mostrarMensaje('Producto no encontrado', 'error');
        return;
    }

    const modal = document.getElementById('productModal');
    const contenidoModal = document.getElementById('modalBody');
    
    if (modal && contenidoModal) {
        contenidoModal.innerHTML = crearContenidoModalProducto(producto);
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

// Crear el contenido del modal de producto
function crearContenidoModalProducto(producto) {
    return `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; align-items: start;">
            <div style="text-align: center; padding: 2rem; background: var(--background-color); border-radius: var(--border-radius);">
                <span style="font-size: 8rem;">${producto.imagen}</span>
                ${producto.esDestacado ? '<div style="background: var(--secondary-color); color: white; padding: 0.5rem; border-radius: var(--border-radius); margin-top: 1rem;">⭐ Producto Destacado</div>' : ''}
            </div>
            <div>
                <div style="color: var(--text-light); font-size: 0.875rem; text-transform: uppercase; margin-bottom: 0.5rem;">
                    ${obtenerNombreCategoria(producto.categoria)}
                </div>
                <h2 style="color: var(--primary-color); margin-bottom: 1rem;">${producto.nombre}</h2>
                <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1rem;">
                    <div style="color: var(--accent-color);">${crearEstrellas(producto.calificacion)}</div>
                    <span style="color: var(--text-light);">${producto.calificacion} (${producto.reseñas} reseñas)</span>
                </div>
                <p style="color: var(--text-light); line-height: 1.6; margin-bottom: 1.5rem;">${producto.descripcion}</p>
                <div style="font-size: 1.5rem; font-weight: bold; color: var(--secondary-color); margin-bottom: 1rem;">
                    $${producto.precio.toFixed(2)}
                </div>
                <div style="color: var(--text-light); margin-bottom: 1.5rem; ${producto.stock < 10 ? 'color: var(--secondary-color); font-weight: bold;' : ''}">
                    <i class="fas fa-box"></i> Stock disponible: ${producto.stock} unidades
                    ${producto.stock < 10 ? '<br><i class="fas fa-exclamation-triangle"></i> ¡Pocas unidades disponibles!' : ''}
                </div>
                <button class="btn-primary" onclick="agregarProductoAlCarrito(${producto.id}); cerrarModal();" style="width: 100%;">
                    <i class="fas fa-cart-plus"></i> Agregar al Carrito
                </button>
            </div>
        </div>
    `;
}

// Cerrar modal de producto
function cerrarModal() {
    const modal = document.getElementById('productModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// ==========================================
// FUNCIONES DE UTILIDAD
// ==========================================

// Obtener el nombre completo de una categoría
function obtenerNombreCategoria(idCategoria) {
    const categoria = categorias.find(cat => cat.id === idCategoria);
    return categoria ? categoria.nombre : idCategoria;
}

// Animar la aparición de productos nuevos
function animarProductosNuevos(contenedor) {
    const productosNuevos = contenedor.querySelectorAll('.product-card:not(.fade-in)');
    productosNuevos.forEach((producto, indice) => {
        setTimeout(() => {
            producto.classList.add('fade-in');
        }, indice * 100);
    });
}

// Mostrar resultados de búsqueda
function mostrarResultadosBusqueda() {
    const totalProductos = productosFiltrados.length;
    const textoBusqueda = document.getElementById('searchInput').value.trim();
    
    if (textoBusqueda || document.getElementById('categoryFilter').value) {
        console.log(`🔍 Búsqueda: "${textoBusqueda}" - ${totalProductos} productos encontrados`);
        
        if (totalProductos === 0) {
            const contenedor = document.getElementById('productsGrid');
            if (contenedor) {
                contenedor.innerHTML = `
                    <div style="grid-column: 1 / -1; text-align: center; padding: 3rem;">
                        <i class="fas fa-search" style="font-size: 3rem; color: var(--text-light); margin-bottom: 1rem;"></i>
                        <h3 style="color: var(--text-color); margin-bottom: 0.5rem;">No se encontraron productos</h3>
                        <p style="color: var(--text-light);">Intenta con otros términos de búsqueda</p>
                        <button class="btn-secondary" onclick="limpiarFiltros()" style="margin-top: 1rem;">
                            Limpiar Filtros
                        </button>
                    </div>
                `;
            }
        }
    }
}

// Limpiar todos los filtros
function limpiarFiltros() {
    document.getElementById('searchInput').value = '';
    document.getElementById('categoryFilter').value = '';
    document.getElementById('priceFilter').value = '';
    document.getElementById('sortFilter').value = 'name';
    aplicarTodosFiltros();
}

// ==========================================
// FUNCIONES DE INICIALIZACIÓN
// ==========================================

// Configurar eventos para la visualización de productos
function configurarEventosProductos() {
    // Búsqueda en tiempo real
    const campoBusqueda = document.getElementById('searchInput');
    if (campoBusqueda) {
        campoBusqueda.addEventListener('input', esperarYEjecutar(buscarProductos, 300));
    }

    // Botón de búsqueda
    const botonBusqueda = document.getElementById('searchBtn');
    if (botonBusqueda) {
        botonBusqueda.addEventListener('click', buscarProductos);
    }

    // Filtros
    const filtros = ['categoryFilter', 'priceFilter', 'sortFilter'];
    filtros.forEach(idFiltro => {
        const filtro = document.getElementById(idFiltro);
        if (filtro) {
            filtro.addEventListener('change', aplicarTodosFiltros);
        }
    });

    // Botón cargar más
    const botonCargarMas = document.getElementById('loadMoreBtn');
    if (botonCargarMas) {
        botonCargarMas.addEventListener('click', cargarMasProductos);
    }

    // Cerrar modal
    const botonCerrarModal = document.getElementById('closeModal');
    if (botonCerrarModal) {
        botonCerrarModal.addEventListener('click', cerrarModal);
    }

    // Categorías clickeables
    const tarjetasCategorias = document.querySelectorAll('.category-card');
    tarjetasCategorias.forEach(tarjeta => {
        tarjeta.addEventListener('click', function() {
            const categoria = this.dataset.category;
            if (categoria) {
                filtrarPorCategoria(categoria);
            }
        });
    });
}

// Inicializar la visualización de productos
function inicializarVisualizacionProductos() {
    productosFiltrados = [...productos];
    configurarEventosProductos();
    mostrarProductosEnPagina();
    console.log('👁️ Sistema de visualización de productos inicializado');
}

// ==========================================
// FUNCIONES AUXILIARES PARA PRODUCTOS
// ==========================================

// Formatear número de reseñas de manera legible
function formatearNumeroReseñas(numeroReseñas) {
    if (numeroReseñas === 0) return 'Sin reseñas';
    if (numeroReseñas === 1) return '1 reseña';
    if (numeroReseñas < 1000) return `${numeroReseñas} reseñas`;
    
    // Para números grandes, usar formato abreviado
    const miles = Math.floor(numeroReseñas / 1000);
    const resto = numeroReseñas % 1000;
    
    if (resto === 0) return `${miles}k reseñas`;
    return `${miles}.${Math.floor(resto / 100)}k reseñas`;
}

// Obtener texto apropiado para mostrar el stock
function obtenerTextoStock(stock) {
    if (stock === 0) {
        return '❌ Agotado';
    } else if (stock === 1) {
        return '⚠️ Última unidad';
    } else if (stock < 5) {
        return `⚠️ Solo quedan ${stock} unidades`;
    } else if (stock < 10) {
        return `📦 Pocas unidades (${stock})`;
    } else if (stock < 50) {
        return `📦 Stock: ${stock} unidades`;
    } else {
        return '📦 Disponible';
    }
}