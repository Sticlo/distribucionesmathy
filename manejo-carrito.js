// ==========================================
// MANEJO DEL CARRITO DE COMPRAS
// ==========================================
// Este archivo contiene todas las funciones para manejar el carrito

// Variables del carrito
let carritoProductos = [];

// ==========================================
// FUNCIONES PRINCIPALES DEL CARRITO
// ==========================================

// Agregar un producto al carrito
function agregarProductoAlCarrito(idProducto) {
    const producto = buscarProductoPorId(idProducto);
    if (!producto) {
        mostrarMensaje('Producto no encontrado', 'error');
        return;
    }

    // Verificar si hay stock disponible
    if (producto.stock <= 0) {
        mostrarMensaje(`❌ ${producto.nombre} está agotado`, 'error');
        return;
    }

    // Buscar si el producto ya está en el carrito
    const productoEnCarrito = carritoProductos.find(item => item.id === idProducto);
    
    if (productoEnCarrito) {
        // Verificar si podemos agregar más (no exceder stock)
        if (productoEnCarrito.cantidad >= producto.stock) {
            mostrarMensaje(`❌ No hay más stock de ${producto.nombre} (máximo ${producto.stock})`, 'error');
            return;
        }
        // Si ya existe, aumentar la cantidad
        productoEnCarrito.cantidad++;
    } else {
        // Si no existe, agregarlo con cantidad 1
        carritoProductos.push({
            ...producto,
            cantidad: 1
        });
    }

    actualizarVistaCarrito();
    guardarCarritoEnMemoria();
    mostrarMensaje(`✅ ${producto.nombre} agregado al carrito`);
}

// Eliminar un producto del carrito
function eliminarProductoDelCarrito(idProducto) {
    carritoProductos = carritoProductos.filter(item => item.id !== idProducto);
    actualizarVistaCarrito();
    guardarCarritoEnMemoria();
    mostrarMensaje('Producto eliminado del carrito');
}

// Cambiar la cantidad de un producto en el carrito
function cambiarCantidadProducto(idProducto, nuevaCantidad) {
    if (nuevaCantidad <= 0) {
        eliminarProductoDelCarrito(idProducto);
        return;
    }

    const productoEnCarrito = carritoProductos.find(item => item.id === idProducto);
    const productoOriginal = buscarProductoPorId(idProducto);
    
    if (productoEnCarrito && productoOriginal) {
        // Verificar que no exceda el stock disponible
        if (nuevaCantidad > productoOriginal.stock) {
            mostrarMensaje(`❌ Solo hay ${productoOriginal.stock} unidades disponibles de ${productoOriginal.nombre}`, 'error');
            // Ajustar automáticamente al stock máximo disponible
            productoEnCarrito.cantidad = productoOriginal.stock;
        } else {
            productoEnCarrito.cantidad = nuevaCantidad;
        }
        
        actualizarVistaCarrito();
        guardarCarritoEnMemoria();
    }
}

// Calcular el total del carrito
function calcularTotalCarrito() {
    return carritoProductos.reduce((total, producto) => {
        return total + (producto.precio * producto.cantidad);
    }, 0);
}

// Contar total de productos en el carrito
function contarProductosEnCarrito() {
    return carritoProductos.reduce((total, producto) => total + producto.cantidad, 0);
}

// Vaciar completamente el carrito
function vaciarCarrito() {
    carritoProductos = [];
    actualizarVistaCarrito();
    guardarCarritoEnMemoria();
    mostrarMensaje('Carrito vaciado');
}

// ==========================================
// FUNCIONES DE VISTA DEL CARRITO
// ==========================================

// Actualizar la vista del carrito
function actualizarVistaCarrito() {
    actualizarContadorCarrito();
    actualizarListaProductosCarrito();
    actualizarTotalCarrito();
}

// Actualizar el contador del carrito en el header
function actualizarContadorCarrito() {
    const contadorCarrito = document.getElementById('cartCount');
    if (contadorCarrito) {
        const totalProductos = contarProductosEnCarrito();
        contadorCarrito.textContent = totalProductos;
    }
}

// Actualizar la lista de productos en el carrito
function actualizarListaProductosCarrito() {
    const contenedorProductos = document.getElementById('cartItems');
    if (!contenedorProductos) return;

    contenedorProductos.innerHTML = '';
    
    if (carritoProductos.length === 0) {
        contenedorProductos.innerHTML = `
            <div style="text-align: center; padding: 2rem; color: var(--text-light);">
                <i class="fas fa-shopping-cart" style="font-size: 3rem; margin-bottom: 1rem;"></i>
                <p>Tu carrito está vacío</p>
                <p>¡Agrega algunos productos!</p>
            </div>
        `;
        return;
    }

    carritoProductos.forEach(producto => {
        const elementoProducto = crearElementoProductoCarrito(producto);
        contenedorProductos.appendChild(elementoProducto);
    });
}

// Crear el elemento HTML para un producto en el carrito
function crearElementoProductoCarrito(producto) {
    const divProducto = document.createElement('div');
    divProducto.className = 'cart-item';
    
    divProducto.innerHTML = `
        <div class="cart-item-image">
            <img src="${producto.imagen}" 
                 alt="${producto.nombre}" 
                 onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
                 style="width: 60px; height: 60px; object-fit: contain; border-radius: 4px;">
            <div class="emoji-fallback" style="display: none; font-size: 2rem; width: 60px; height: 60px; align-items: center; justify-content: center;">
                ${producto.imagenFallback || producto.imagen}
            </div>
        </div>
        <div class="cart-item-info">
            <div class="cart-item-name">${producto.nombre}</div>
            <div class="cart-item-price">$${producto.precio.toFixed(2)}</div>
            <div class="cart-item-controls">
                <button class="quantity-btn" onclick="cambiarCantidadProducto(${producto.id}, ${producto.cantidad - 1})">
                    <i class="fas fa-minus"></i>
                </button>
                <span class="quantity">${producto.cantidad}</span>
                <button class="quantity-btn" onclick="cambiarCantidadProducto(${producto.id}, ${producto.cantidad + 1})">
                    <i class="fas fa-plus"></i>
                </button>
                <button class="remove-item" onclick="eliminarProductoDelCarrito(${producto.id})">
                    <i class="fas fa-trash"></i> Eliminar
                </button>
            </div>
        </div>
    `;
    
    return divProducto;
}

// Actualizar el total del carrito
function actualizarTotalCarrito() {
    const elementoTotal = document.getElementById('cartTotal');
    if (elementoTotal) {
        const total = calcularTotalCarrito();
        elementoTotal.textContent = total.toFixed(2);
    }
}

// ==========================================
// FUNCIONES DE CONTROL DEL CARRITO
// ==========================================

// Abrir/cerrar el carrito
function alternarCarrito() {
    const carritoLateral = document.getElementById('cartSidebar');
    const overlay = document.getElementById('overlay');
    
    if (carritoLateral && overlay) {
        carritoLateral.classList.toggle('active');
        overlay.classList.toggle('active');
    }
}

// Cerrar el carrito
function cerrarCarrito() {
    const carritoLateral = document.getElementById('cartSidebar');
    const overlay = document.getElementById('overlay');
    
    if (carritoLateral && overlay) {
        carritoLateral.classList.remove('active');
        overlay.classList.remove('active');
    }
}

// ==========================================
// FUNCIONES DE COMPRA
// ==========================================

// Procesar la compra (simulado)
function procesarCompra() {
    if (carritoProductos.length === 0) {
        mostrarMensaje('Tu carrito está vacío', 'error');
        return;
    }

    // Verificar stock disponible antes de procesar
    const stockInsuficiente = verificarStockDisponible();
    if (stockInsuficiente.length > 0) {
        let mensaje = '❌ Problemas con el stock:\n\n';
        stockInsuficiente.forEach(problema => {
            if (problema.error === 'Producto no encontrado') {
                mensaje += `• ${problema.nombre}: Producto no encontrado\n`;
            } else {
                mensaje += `• ${problema.nombre}:\n`;
                mensaje += `  Solicitado: ${problema.cantidad} unidades\n`;
                mensaje += `  Disponible: ${problema.stockDisponible} unidades\n\n`;
            }
        });
        mensaje += 'Por favor, ajusta las cantidades en tu carrito.';
        
        alert(mensaje);
        return;
    }

    const total = calcularTotalCarrito();
    const totalProductos = contarProductosEnCarrito();
    
    // Crear resumen de productos para confirmación
    let resumenProductos = '';
    carritoProductos.forEach(item => {
        resumenProductos += `• ${item.nombre}: ${item.cantidad} x $${item.precio.toFixed(2)} = $${(item.cantidad * item.precio).toFixed(2)}\n`;
    });
    
    // Mostrar confirmación detallada
    const confirmar = confirm(
        `🛒 CONFIRMAR COMPRA\n\n` +
        `PRODUCTOS:\n${resumenProductos}\n` +
        `TOTAL DE PRODUCTOS: ${totalProductos}\n` +
        `TOTAL A PAGAR: $${total.toFixed(2)}\n\n` +
        `⚠️ Esta acción descontará el stock automáticamente.\n\n` +
        `¿Continuar con la compra?`
    );
    
    if (confirmar) {
        // Simular procesamiento
        mostrarMensaje('⏳ Procesando compra...', 'info');
        
        setTimeout(() => {
            // Descontar stock de productos
            const productosActualizados = descontarStockProductos();
            
            // Generar resumen de compra
            const resumenCompra = generarResumenCompra(productosActualizados);
            
            // Limpiar carrito
            vaciarCarrito();
            cerrarCarrito();
            
            mostrarMensaje('🎉 ¡Compra realizada con éxito!');
            
            // Mostrar resumen detallado
            setTimeout(() => {
                alert(resumenCompra);
            }, 1000);
            
        }, 1500);
    }
}

// ==========================================
// FUNCIONES DE ALMACENAMIENTO
// ==========================================

// Guardar el carrito en la memoria del navegador
function guardarCarritoEnMemoria() {
    try {
        localStorage.setItem('ferreteria_carrito', JSON.stringify(carritoProductos));
    } catch (error) {
        console.warn('No se pudo guardar el carrito:', error);
    }
}

// Cargar el carrito desde la memoria del navegador
function cargarCarritoDesdeMemoria() {
    try {
        const carritoGuardado = localStorage.getItem('ferreteria_carrito');
        if (carritoGuardado) {
            carritoProductos = JSON.parse(carritoGuardado);
            actualizarVistaCarrito();
        }
    } catch (error) {
        console.warn('No se pudo cargar el carrito:', error);
        carritoProductos = [];
    }
}

// ==========================================
// FUNCIONES DE INICIALIZACIÓN
// ==========================================

// Configurar los eventos del carrito
function configurarEventosCarrito() {
    // Botón del carrito en el header
    const iconoCarrito = document.getElementById('cartIcon');
    if (iconoCarrito) {
        iconoCarrito.addEventListener('click', alternarCarrito);
    }

    // Botón cerrar carrito
    const botonCerrar = document.getElementById('closeCart');
    if (botonCerrar) {
        botonCerrar.addEventListener('click', cerrarCarrito);
    }

    // Botón de compra
    const botonCompra = document.getElementById('checkoutBtn');
    if (botonCompra) {
        botonCompra.addEventListener('click', procesarCompra);
    }

    // Cerrar carrito al hacer clic en el overlay
    const overlay = document.getElementById('overlay');
    if (overlay) {
        overlay.addEventListener('click', function(evento) {
            if (evento.target === overlay) {
                cerrarCarrito();
            }
        });
    }
}

// Inicializar el carrito cuando se carga la página
function inicializarCarrito() {
    cargarCarritoDesdeMemoria();
    configurarEventosCarrito();
    console.log('🛒 Sistema de carrito inicializado');
}

// ==========================================
// FUNCIONES DE CONTROL DE STOCK
// ==========================================

// Verificar si hay stock suficiente para todos los productos del carrito
function verificarStockDisponible() {
    const productosConStockInsuficiente = [];
    
    carritoProductos.forEach(itemCarrito => {
        const productoOriginal = buscarProductoPorId(itemCarrito.id);
        if (!productoOriginal) {
            productosConStockInsuficiente.push({
                nombre: `Producto ID ${itemCarrito.id}`,
                cantidad: itemCarrito.cantidad,
                stockDisponible: 0,
                error: 'Producto no encontrado'
            });
            return;
        }
        
        if (itemCarrito.cantidad > productoOriginal.stock) {
            productosConStockInsuficiente.push({
                nombre: productoOriginal.nombre,
                cantidad: itemCarrito.cantidad,
                stockDisponible: productoOriginal.stock,
                error: 'Stock insuficiente'
            });
        }
    });
    
    return productosConStockInsuficiente;
}

// Descontar stock de productos después de una compra exitosa
function descontarStockProductos() {
    let productosActualizados = [];
    
    carritoProductos.forEach(itemCarrito => {
        const indiceProducto = productos.findIndex(p => p.id === itemCarrito.id);
        if (indiceProducto !== -1) {
            const stockAnterior = productos[indiceProducto].stock;
            productos[indiceProducto].stock -= itemCarrito.cantidad;
            
            // Asegurar que el stock no sea negativo
            if (productos[indiceProducto].stock < 0) {
                productos[indiceProducto].stock = 0;
            }
            
            productosActualizados.push({
                nombre: productos[indiceProducto].nombre,
                stockAnterior: stockAnterior,
                stockNuevo: productos[indiceProducto].stock,
                cantidadComprada: itemCarrito.cantidad
            });
            
            console.log(`📦 Stock actualizado: ${productos[indiceProducto].nombre} - Stock anterior: ${stockAnterior} → Nuevo stock: ${productos[indiceProducto].stock}`);
        }
    });
    
    // Guardar cambios en memoria
    guardarProductosEnMemoria();
    
    // Actualizar todas las vistas para reflejar el nuevo stock
    setTimeout(() => {
        if (typeof actualizarTodasLasVistas === 'function') {
            actualizarTodasLasVistas();
        }
        if (typeof mostrarProductosEnPagina === 'function') {
            productosFiltrados = [...productos];
            mostrarProductosEnPagina();
        }
    }, 100);
    
    return productosActualizados;
}

// Generar resumen detallado de la compra
function generarResumenCompra(productosActualizados = []) {
    const fecha = new Date().toLocaleDateString('es-ES');
    const hora = new Date().toLocaleTimeString('es-ES');
    const numeroCompra = Math.floor(Math.random() * 100000);
    
    // Usar productos actualizados si están disponibles, sino usar carrito actual
    const productosParaResumen = productosActualizados.length > 0 ? productosActualizados : carritoProductos;
    
    let total = 0;
    if (productosActualizados.length > 0) {
        total = productosActualizados.reduce((suma, item) => suma + (item.precio * item.cantidad), 0);
    } else {
        total = calcularTotalCarrito();
    }
    
    let resumen = `
🧾 COMPROBANTE DE COMPRA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🏪 Distribuciones Mathy - Tu Distribuidor de Confianza
📅 Fecha: ${fecha}
⏰ Hora: ${hora}
🔢 N° Compra: #${numeroCompra}

📦 PRODUCTOS COMPRADOS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`;

    productosParaResumen.forEach(item => {
        const subtotal = item.precio * item.cantidad;
        resumen += `\n${item.imagen} ${item.nombre}`;
        resumen += `\n   Cantidad: ${item.cantidad} x $${item.precio.toFixed(2)} = $${subtotal.toFixed(2)}`;
        
        // Si tenemos información de stock, incluirla
        if (typeof item.stockAnterior !== 'undefined' && typeof item.stockActual !== 'undefined') {
            resumen += `\n   Stock anterior: ${item.stockAnterior} → Stock actual: ${item.stockActual}`;
        }
    });

    resumen += `
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
💰 TOTAL: $${total.toFixed(2)}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

✅ Stock actualizado automáticamente
📧 Recibirás confirmación por email
🚚 Envío estimado: 2-3 días hábiles

¡Gracias por tu compra! 🎉`;

    return resumen;
}

// Función para actualizar todas las vistas después de cambios de stock
function actualizarTodasLasVistas() {
    // Refrescar la visualización de productos
    if (typeof mostrarProductosEnPagina === 'function') {
        mostrarProductosEnPagina();
    }
    
    // Actualizar carrito visual
    actualizarCarritoUI();
    
    // Actualizar contador del carrito
    actualizarContadorCarrito();
    
    // Si el panel de admin está abierto, actualizarlo también
    if (typeof actualizarTablaProductos === 'function') {
        actualizarTablaProductos();
    }
    
    // Forzar repintado de la página para asegurar que todos los cambios se vean
    setTimeout(() => {
        window.dispatchEvent(new Event('resize'));
        // También disparar evento personalizado para notificar cambios de stock
        window.dispatchEvent(new CustomEvent('stockActualizado'));
    }, 100);
}