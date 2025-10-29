// ==========================================
// PANEL DE ADMINISTRACIÓN - CRUD
// ==========================================
// Este archivo maneja el panel para Crear, Leer, Actualizar y Eliminar productos

// Variables del panel de administración
let productoEnEdicion = null;
let siguienteIdProducto = 21; // Valor inicial seguro
let accionPendiente = null;

// Inicializar siguiente ID basado en productos existentes
function inicializarSiguienteId() {
    try {
        if (productos && productos.length > 0) {
            siguienteIdProducto = Math.max(...productos.map(p => p.id)) + 1;
            console.log('📊 Siguiente ID inicializado:', siguienteIdProducto);
        } else {
            siguienteIdProducto = 21; // Valor por defecto si no hay productos
            console.log('📊 Usando ID por defecto:', siguienteIdProducto);
        }
    } catch (error) {
        console.error('❌ Error inicializando ID:', error);
        siguienteIdProducto = 21; // Valor de emergencia
    }
}

// ==========================================
// FUNCIONES PRINCIPALES DEL PANEL
// ==========================================

// Abrir el panel de administración
function abrirPanelAdministracion() {
    const panel = document.getElementById('adminPanel');
    if (panel) {
        panel.classList.add('active');
        document.body.style.overflow = 'hidden';
        cargarTablaDeProductos();
        actualizarEstadisticasPanel();
    }
}

// Cerrar el panel de administración
function cerrarPanelAdministracion() {
    const panel = document.getElementById('adminPanel');
    if (panel) {
        panel.classList.remove('active');
        document.body.style.overflow = 'auto';
        cancelarEdicionProducto();
    }
}

// Cambiar entre las pestañas del panel
function cambiarPestañaPanel(nombrePestaña) {
    // Quitar clase activa de todos los botones y contenidos
    const botonesPestaña = document.querySelectorAll('.tab-btn');
    const contenidosPestaña = document.querySelectorAll('.tab-content');
    
    botonesPestaña.forEach(boton => boton.classList.remove('active'));
    contenidosPestaña.forEach(contenido => contenido.classList.remove('active'));
    
    // Activar la pestaña seleccionada
    const botonActivo = document.querySelector(`[data-tab="${nombrePestaña}"]`);
    const contenidoActivo = document.getElementById(`tab-${nombrePestaña}`);
    
    if (botonActivo) botonActivo.classList.add('active');
    if (contenidoActivo) contenidoActivo.classList.add('active');
    
    // Cargar contenido específico de la pestaña
    switch (nombrePestaña) {
        case 'productos':
            cargarTablaDeProductos();
            break;
        case 'agregar':
            // Limpiar formulario solo si no estamos editando
            if (!productoEnEdicion) {
                limpiarFormularioProducto();
                setTimeout(() => {
                    cargarValoresPorDefecto();
                }, 100);
            }
            break;
        case 'calificaciones':
            cargarGestionCalificaciones();
            break;
        case 'estadisticas':
            actualizarEstadisticasPanel();
            break;
    }
}

// ==========================================
// CRUD: CREAR PRODUCTO
// ==========================================

// Crear un nuevo producto
function crearNuevoProducto(datosProducto) {
    console.log('🆕 Creando nuevo producto con datos:', datosProducto);
    
    // Verificar que siguienteIdProducto esté inicializado
    if (!siguienteIdProducto || siguienteIdProducto <= 0) {
        console.warn('⚠️ Reinicializando siguienteIdProducto...');
        inicializarSiguienteId();
    }
    
    const nuevoProducto = {
        id: siguienteIdProducto++,
        nombre: datosProducto.nombre,
        categoria: datosProducto.categoria,
        precio: parseFloat(datosProducto.precio),
        descripcion: datosProducto.descripcion,
        imagen: datosProducto.imagen || datosProducto.imagenFallback || '📦',
        imagenFallback: datosProducto.imagenFallback || '📦',
        calificacion: parseFloat(datosProducto.calificacion) || 4.0,
        reseñas: parseInt(datosProducto.reseñas) || 0,
        stock: parseInt(datosProducto.stock),
        esDestacado: datosProducto.esDestacado || false
    };
    
    console.log('📦 Producto creado:', nuevoProducto);
    
    productos.push(nuevoProducto);
    guardarProductosEnMemoria();
    actualizarTodasLasVistas();
    mostrarMensaje(`✅ Producto "${nuevoProducto.nombre}" creado exitosamente`);
    
    console.log(`✅ Total de productos después de agregar: ${productos.length}`);
    return nuevoProducto;
}

// ==========================================
// CRUD: LEER PRODUCTOS
// ==========================================

// Cargar la tabla de productos en el panel
function cargarTablaDeProductos() {
    const cuerpoTabla = document.getElementById('productsTableBody');
    if (!cuerpoTabla) return;
    
    cuerpoTabla.innerHTML = '';
    
    const productosFiltrados = obtenerProductosFiltradosAdmin();
    
    if (productosFiltrados.length === 0) {
        cuerpoTabla.innerHTML = `
            <tr>
                <td colspan="7" style="text-align: center; padding: 2rem; color: var(--text-light);">
                    <i class="fas fa-inbox" style="font-size: 2rem; margin-bottom: 0.5rem;"></i>
                    <br>No hay productos que mostrar
                </td>
            </tr>
        `;
        return;
    }
    
    productosFiltrados.forEach(producto => {
        const fila = crearFilaProductoTabla(producto);
        cuerpoTabla.appendChild(fila);
    });
}

// Crear una fila para la tabla de productos
function crearFilaProductoTabla(producto) {
    const fila = document.createElement('tr');
    fila.innerHTML = `
        <td>${producto.id}</td>
        <td>
            <div class="product-name-cell">
                <div class="admin-product-icon">
                    <img src="${producto.imagen}" 
                         alt="${producto.nombre}" 
                         onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
                         style="width: 40px; height: 40px; object-fit: contain; border-radius: 4px;">
                    <div class="emoji-fallback" style="display: none; font-size: 1.5rem; width: 40px; height: 40px; align-items: center; justify-content: center;">
                        ${producto.imagenFallback || '📦'}
                    </div>
                </div>
                <div>
                    <div class="product-name">${producto.nombre}</div>
                    <div class="product-description">${acortarTexto(producto.descripcion, 50)}</div>
                </div>
            </div>
        </td>
        <td><span class="category-badge">${obtenerNombreCategoria(producto.categoria)}</span></td>
        <td class="price-cell">$${producto.precio.toFixed(2)}</td>
        <td class="stock-cell ${producto.stock < 10 ? 'low-stock' : ''}">${producto.stock}</td>
        <td class="rating-cell">
            <span class="rating-stars">${crearEstrellas(producto.calificacion)}</span>
            <span class="rating-text">${producto.calificacion}</span>
        </td>
        <td class="actions-cell">
            <button class="action-btn edit-btn" onclick="editarProducto(${producto.id})" title="Editar producto">
                <i class="fas fa-edit"></i>
            </button>
            <button class="action-btn delete-btn" onclick="confirmarEliminarProducto(${producto.id})" title="Eliminar producto">
                <i class="fas fa-trash"></i>
            </button>
        </td>
    `;
    return fila;
}

// Obtener productos filtrados para el admin
function obtenerProductosFiltradosAdmin() {
    const textoBusqueda = document.getElementById('adminSearchInput')?.value.toLowerCase() || '';
    const categoriaFiltro = document.getElementById('adminCategoryFilter')?.value || '';
    
    return productos.filter(producto => {
        const coincideBusqueda = !textoBusqueda || 
            producto.nombre.toLowerCase().includes(textoBusqueda) ||
            producto.descripcion.toLowerCase().includes(textoBusqueda);
        
        const coincideCategoria = !categoriaFiltro || producto.categoria === categoriaFiltro;
        
        return coincideBusqueda && coincideCategoria;
    });
}

// ==========================================
// CRUD: ACTUALIZAR PRODUCTO
// ==========================================

// Actualizar un producto existente
function actualizarProductoExistente(id, datosProducto) {
    const indice = productos.findIndex(p => p.id === id);
    if (indice === -1) {
        mostrarMensaje('❌ Producto no encontrado', 'error');
        return null;
    }
    
    productos[indice] = {
        ...productos[indice],
        nombre: datosProducto.nombre,
        categoria: datosProducto.categoria,
        precio: parseFloat(datosProducto.precio),
        descripcion: datosProducto.descripcion,
        imagen: datosProducto.imagen || productos[indice].imagen,
        imagenFallback: datosProducto.imagenFallback || productos[indice].imagenFallback,
        calificacion: parseFloat(datosProducto.calificacion) || productos[indice].calificacion,
        reseñas: parseInt(datosProducto.reseñas) || productos[indice].reseñas,
        stock: parseInt(datosProducto.stock),
        esDestacado: datosProducto.esDestacado || false
    };
    
    guardarProductosEnMemoria();
    actualizarTodasLasVistas();
    mostrarMensaje(`✅ Producto "${productos[indice].nombre}" actualizado exitosamente`);
    
    console.log('✅ Producto actualizado exitosamente:', productos[indice]);
    return productos[indice];
}

// Editar un producto (cargar en formulario)
function editarProducto(id) {
    const producto = buscarProductoPorId(id);
    if (!producto) {
        mostrarMensaje('❌ Producto no encontrado', 'error');
        return;
    }
    
    console.log('📝 Iniciando edición del producto:', producto);
    productoEnEdicion = producto;
    
    // Llenar el formulario con los datos del producto
    document.getElementById('productName').value = producto.nombre;
    document.getElementById('productCategory').value = producto.categoria;
    document.getElementById('productPrice').value = producto.precio;
    document.getElementById('productDescription').value = producto.descripcion;
    document.getElementById('productIcon').value = producto.imagenFallback || producto.imagen;
    document.getElementById('productRating').value = producto.calificacion;
    document.getElementById('productReviews').value = producto.reseñas;
    document.getElementById('productStock').value = producto.stock;
    document.getElementById('productFeatured').checked = producto.esDestacado;
    
    // Mostrar vista previa de imagen si existe
    mostrarVistaPreviewExistente(producto.imagen);
    
    // Cambiar el texto del botón
    const textoBoton = document.getElementById('formSubmitText');
    if (textoBoton) textoBoton.textContent = 'Actualizar Producto';
    
    // Cambiar a la pestaña de agregar/editar
    cambiarPestañaPanel('agregar');
    
    mostrarMensaje(`📝 Editando: ${producto.nombre}`);
    console.log('✅ Producto cargado en formulario para edición');
}

// ==========================================
// CRUD: ELIMINAR PRODUCTO
// ==========================================

// Eliminar un producto
function eliminarProducto(id) {
    const indice = productos.findIndex(p => p.id === id);
    if (indice === -1) {
        mostrarMensaje('❌ Producto no encontrado', 'error');
        return false;
    }
    
    const productoEliminado = productos[indice];
    productos.splice(indice, 1);
    
    // Eliminar del carrito si existe
    carritoProductos = carritoProductos.filter(item => item.id !== id);
    actualizarVistaCarrito();
    
    guardarProductosEnMemoria();
    guardarCarritoEnMemoria();
    actualizarTodasLasVistas();
    mostrarMensaje(`🗑️ Producto "${productoEliminado.nombre}" eliminado exitosamente`);
    
    return true;
}

// Confirmar eliminación de producto
function confirmarEliminarProducto(id) {
    const producto = buscarProductoPorId(id);
    if (!producto) return;
    
    mostrarConfirmacion(
        '¿Eliminar Producto?',
        `¿Estás seguro de que deseas eliminar "${producto.nombre}"? Esta acción no se puede deshacer.`,
        () => eliminarProducto(id)
    );
}

// ==========================================
// MANEJO DEL FORMULARIO
// ==========================================

// Manejar el envío del formulario de producto
function manejarFormularioProducto(evento) {
    evento.preventDefault();
    
    console.log('🚀 Iniciando proceso de agregar/editar producto...');
    console.log('📋 Producto en edición:', productoEnEdicion ? `ID: ${productoEnEdicion.id}, Nombre: ${productoEnEdicion.nombre}` : 'Ninguno (nuevo producto)');
    
    try {
        // Obtener datos básicos del formulario
        const datosBasicos = obtenerDatosFormularioBasicos();
        console.log('📦 Datos básicos obtenidos:', datosBasicos);
        
        // Validar los datos
        const erroresValidacion = validarDatosProducto(datosBasicos);
        if (erroresValidacion.length > 0) {
            console.error('❌ Errores de validación:', erroresValidacion);
            mostrarMensajeAdmin(`❌ Errores: ${erroresValidacion.join(', ')}`, 'error');
            return;
        }
        
        // Procesar imagen si existe (sin bloquear el proceso)
        const imageFile = document.getElementById('productImage').files[0];
        if (imageFile) {
            console.log('📸 Imagen detectada, procesando...');
            procesarImagenAsync(imageFile, datosBasicos);
        } else {
            console.log('📝 Sin imagen, procesando producto directamente...');
            crearProductoFinal(datosBasicos);
        }
        
    } catch (error) {
        console.error('❌ Error en manejarFormularioProducto:', error);
        mostrarMensajeAdmin('❌ Error al procesar el producto: ' + error.message, 'error');
    }
}

// Función para crear el producto final
function crearProductoFinal(datosProducto) {
    try {
        if (productoEnEdicion) {
            // Actualizar producto existente
            console.log('✏️ Actualizando producto existente ID:', productoEnEdicion.id);
            const productoActualizado = actualizarProductoExistente(productoEnEdicion.id, datosProducto);
            if (productoActualizado) {
                mostrarMensajeAdmin('✅ Producto actualizado correctamente', 'success');
                // Limpiar estado de edición después de actualizar
                productoEnEdicion = null;
            }
        } else {
            // Crear nuevo producto
            console.log('➕ Creando nuevo producto...');
            const nuevoProducto = crearNuevoProducto(datosProducto);
            if (nuevoProducto) {
                mostrarMensajeAdmin('✅ Producto agregado correctamente', 'success');
            }
        }
        
        // Limpiar formulario y volver a la lista
        cancelarEdicionProducto(); // Esto limpiará el formulario correctamente
        cambiarPestañaPanel('productos');
        
    } catch (error) {
        console.error('❌ Error creando producto:', error);
        mostrarMensajeAdmin('❌ Error al crear el producto: ' + error.message, 'error');
    }
}

// Procesar imagen de forma asíncrona (sin bloquear)
async function procesarImagenAsync(imageFile, datosProducto) {
    try {
        const timestamp = Date.now();
        const extension = imageFile.name.split('.').pop().toLowerCase();
        const nombreArchivo = `producto-${timestamp}.${extension}`;
        const imagePath = `imagenes/productos/${nombreArchivo}`;
        
        // Actualizar datos con la ruta de imagen
        datosProducto.imagen = imagePath;
        
        // Guardar imagen
        await guardarImagenLocalAsync(imageFile, nombreArchivo);
        console.log('✅ Imagen procesada correctamente');
        
        // Crear producto con imagen
        crearProductoFinal(datosProducto);
        
    } catch (error) {
        console.error('❌ Error procesando imagen:', error);
        // Crear producto sin imagen si falla
        console.log('🔄 Creando producto sin imagen debido a error...');
        crearProductoFinal(datosProducto);
    }
}

// Obtener datos básicos del formulario (sin procesamiento de imagen)
function obtenerDatosFormularioBasicos() {
    const imagenFallback = document.getElementById('productIcon').value.trim() || '📦';
    
    const datos = {
        nombre: document.getElementById('productName').value.trim(),
        categoria: document.getElementById('productCategory').value,
        precio: document.getElementById('productPrice').value,
        descripcion: document.getElementById('productDescription').value.trim(),
        imagen: imagenFallback, // Usar emoji por defecto
        imagenFallback: imagenFallback,
        calificacion: document.getElementById('productRating').value,
        reseñas: document.getElementById('productReviews').value,
        stock: document.getElementById('productStock').value,
        esDestacado: document.getElementById('productFeatured').checked
    };
    
    console.log('📋 Datos básicos extraídos:', datos);
    return datos;
}

// Procesar formulario con imagen de forma asíncrona (DEPRECADA - usar procesarImagenAsync)
async function procesarFormularioConImagen() {
    const imageFile = document.getElementById('productImage').files[0];
    let imagePath = '';
    let imagenFallback = document.getElementById('productIcon').value.trim() || '📦';

    // Si hay una imagen seleccionada, procesarla
    if (imageFile) {
        try {
            console.log('📸 Procesando imagen:', imageFile.name);
            // Generar nombre único para la imagen basado en timestamp
            const timestamp = Date.now();
            const extension = imageFile.name.split('.').pop().toLowerCase();
            const nombreArchivo = `producto-${timestamp}.${extension}`;
            imagePath = `imagenes/productos/${nombreArchivo}`;
            
            // Guardar la imagen y esperar a que termine
            await guardarImagenLocalAsync(imageFile, nombreArchivo);
            console.log('✅ Imagen guardada:', nombreArchivo);
        } catch (error) {
            console.error('❌ Error guardando imagen:', error);
            // Continuar sin imagen si hay error
            imagePath = '';
        }
    }

    const datosProducto = {
        nombre: document.getElementById('productName').value.trim(),
        categoria: document.getElementById('productCategory').value,
        precio: document.getElementById('productPrice').value,
        descripcion: document.getElementById('productDescription').value.trim(),
        imagen: imagePath || imagenFallback, // Usar imagen o emoji de respaldo
        imagenFallback: imagenFallback,
        calificacion: document.getElementById('productRating').value,
        reseñas: document.getElementById('productReviews').value,
        stock: document.getElementById('productStock').value,
        esDestacado: document.getElementById('productFeatured').checked
    };
    
    return datosProducto;
}

// Obtener datos del formulario (versión simplificada para compatibilidad)
function obtenerDatosFormulario() {
    let imagenFallback = document.getElementById('productIcon').value.trim() || '📦';

    return {
        nombre: document.getElementById('productName').value.trim(),
        categoria: document.getElementById('productCategory').value,
        precio: document.getElementById('productPrice').value,
        descripcion: document.getElementById('productDescription').value.trim(),
        imagen: imagenFallback, // Solo usar emoji si no hay imagen
        imagenFallback: imagenFallback,
        calificacion: document.getElementById('productRating').value,
        reseñas: document.getElementById('productReviews').value,
        stock: document.getElementById('productStock').value,
        esDestacado: document.getElementById('productFeatured').checked
    };
}

// Validar datos del producto
function validarDatosProducto(datos) {
    console.log('🔍 Validando datos del producto...', datos);
    const errores = [];
    
    try {
        if (!datos || typeof datos !== 'object') {
            errores.push('Datos del producto inválidos');
            return errores;
        }
        
        if (!datos.nombre || datos.nombre.trim() === '') {
            errores.push('Nombre es obligatorio');
        }
        
        if (!datos.categoria || datos.categoria === '') {
            errores.push('Categoría es obligatoria');
        }
        
        const precio = parseFloat(datos.precio);
        if (isNaN(precio) || precio <= 0) {
            errores.push('Precio debe ser un número mayor a 0');
        }
        
        if (!datos.descripcion || datos.descripcion.trim() === '') {
            errores.push('Descripción es obligatoria');
        }
        
        const stock = parseInt(datos.stock);
        if (isNaN(stock) || stock < 0) {
            errores.push('Stock debe ser un número mayor o igual a 0');
        }
        
        const calificacion = parseFloat(datos.calificacion);
        if (isNaN(calificacion) || calificacion < 0 || calificacion > 5) {
            errores.push('Calificación debe ser un número entre 0 y 5');
        }
        
        const reseñas = parseInt(datos.reseñas);
        if (isNaN(reseñas) || reseñas < 0) {
            errores.push('Número de reseñas debe ser mayor o igual a 0');
        }
        
        if (!datos.imagen && !datos.imagenFallback) {
            errores.push('Debe proporcionar una imagen o emoji de respaldo');
        }
        
    } catch (error) {
        console.error('❌ Error en validación:', error);
        errores.push('Error interno de validación');
    }
    
    console.log('📊 Resultado de validación:', errores.length === 0 ? 'Válido' : errores);
    return errores;
}

// Función para "guardar" imagen localmente (simulada) - Versión asíncrona
function guardarImagenLocalAsync(file, nombreArchivo) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = function(e) {
            try {
                // Guardar en localStorage para simulación
                const imageData = e.target.result;
                localStorage.setItem(`imagen_${nombreArchivo}`, imageData);
                
                console.log(`✅ Imagen "${nombreArchivo}" guardada localmente`);
                resolve(nombreArchivo);
            } catch (error) {
                console.error('❌ Error guardando en localStorage:', error);
                reject(error);
            }
        };
        reader.onerror = function(error) {
            console.error('❌ Error leyendo archivo:', error);
            reject(error);
        };
        reader.readAsDataURL(file);
    });
}

// Función para "guardar" imagen localmente (simulada) - Versión original para compatibilidad
function guardarImagenLocal(file, nombreArchivo) {
    const reader = new FileReader();
    reader.onload = function(e) {
        // Guardar en localStorage para simulación
        const imageData = e.target.result;
        localStorage.setItem(`imagen_${nombreArchivo}`, imageData);
        
        console.log(`✅ Imagen "${nombreArchivo}" guardada localmente`);
        mostrarMensajeAdmin(`📁 Imagen "${nombreArchivo}" guardada correctamente`, 'success');
    };
    reader.readAsDataURL(file);
}

// Función para mostrar mensajes en el admin
function mostrarMensajeAdmin(mensaje, tipo = 'info') {
    // Crear elemento de mensaje
    const mensajeEl = document.createElement('div');
    mensajeEl.className = `admin-message admin-message-${tipo}`;
    mensajeEl.innerHTML = `
        <i class="fas fa-${tipo === 'success' ? 'check-circle' : tipo === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        ${mensaje}
    `;
    
    // Agregar al panel
    const adminPanel = document.getElementById('adminPanel');
    adminPanel.insertBefore(mensajeEl, adminPanel.firstChild);
    
    // Remover después de 3 segundos
    setTimeout(() => {
        if (mensajeEl.parentNode) {
            mensajeEl.remove();
        }
    }, 3000);
}

// Función para mostrar vista previa de imagen existente
function mostrarVistaPreviewExistente(rutaImagen) {
    const imagePreview = document.getElementById('imagePreview');
    const previewImg = document.getElementById('previewImg');
    
    if (rutaImagen && rutaImagen.includes('imagenes/productos/')) {
        // Verificar si la imagen existe
        const img = new Image();
        img.onload = function() {
            previewImg.src = rutaImagen;
            imagePreview.style.display = 'flex';
        };
        img.onerror = function() {
            // Si la imagen no existe, no mostrar vista previa
            imagePreview.style.display = 'none';
        };
        img.src = rutaImagen;
    } else {
        imagePreview.style.display = 'none';
    }
}

// Función para limpiar el formulario de producto
function limpiarFormularioProducto() {
    // Solo limpiar si no estamos en modo edición
    if (productoEnEdicion) {
        console.log('🔒 No limpiando formulario - producto en edición');
        return;
    }
    
    const form = document.getElementById('productForm');
    if (form) {
        form.reset();
    }
    
    const imagePreview = document.getElementById('imagePreview');
    if (imagePreview) {
        imagePreview.style.display = 'none';
    }
    
    const productImage = document.getElementById('productImage');
    if (productImage) {
        productImage.value = '';
    }
    
    const textoBoton = document.getElementById('formSubmitText');
    if (textoBoton) textoBoton.textContent = 'Agregar Producto';
    
    console.log('🧹 Formulario limpiado');
}

// Función para cargar valores por defecto en el formulario (para facilitar pruebas)
function cargarValoresPorDefecto() {
    if (!document.getElementById('productName').value) {
        document.getElementById('productName').value = 'Nuevo Producto';
        document.getElementById('productCategory').value = 'herramientas';
        document.getElementById('productPrice').value = '25.99';
        document.getElementById('productDescription').value = 'Descripción del nuevo producto';
        document.getElementById('productIcon').value = '🆕';
        document.getElementById('productStock').value = '10';
        document.getElementById('productRating').value = '4.0';
        document.getElementById('productReviews').value = '0';
        console.log('📝 Valores por defecto cargados');
    }
}

// Cancelar edición de producto
function cancelarEdicionProducto() {
    console.log('❌ Cancelando edición de producto');
    productoEnEdicion = null;
    
    // Ahora sí podemos limpiar el formulario
    const form = document.getElementById('productForm');
    if (form) {
        form.reset();
    }
    
    const imagePreview = document.getElementById('imagePreview');
    if (imagePreview) {
        imagePreview.style.display = 'none';
    }
    
    const productImage = document.getElementById('productImage');
    if (productImage) {
        productImage.value = '';
    }
    
    const textoBoton = document.getElementById('formSubmitText');
    if (textoBoton) textoBoton.textContent = 'Agregar Producto';
    
    console.log('🧹 Edición cancelada y formulario limpiado');
}

// ==========================================
// FUNCIONES DE ESTADÍSTICAS
// ==========================================

// Actualizar las estadísticas del panel
function actualizarEstadisticasPanel() {
    // Estadísticas generales
    actualizarEstadisticaGeneral('totalProducts', productos.length);
    actualizarEstadisticaGeneral('featuredProducts', productos.filter(p => p.esDestacado).length);
    actualizarEstadisticaGeneral('totalStock', productos.reduce((suma, p) => suma + p.stock, 0));
    
    const precioPromedio = productos.reduce((suma, p) => suma + p.precio, 0) / productos.length || 0;
    actualizarEstadisticaGeneral('averagePrice', `$${precioPromedio.toFixed(2)}`);
    
    // Estadísticas por categoría
    actualizarEstadisticasCategorias();
}

// Actualizar una estadística general
function actualizarEstadisticaGeneral(id, valor) {
    const elemento = document.getElementById(id);
    if (elemento) elemento.textContent = valor;
}

// Actualizar estadísticas por categorías
function actualizarEstadisticasCategorias() {
    const contenedorStats = document.getElementById('categoryStats');
    if (!contenedorStats) return;
    
    const statsCategoria = {};
    productos.forEach(producto => {
        statsCategoria[producto.categoria] = (statsCategoria[producto.categoria] || 0) + 1;
    });
    
    contenedorStats.innerHTML = '';
    Object.entries(statsCategoria).forEach(([categoria, cantidad]) => {
        const divStat = document.createElement('div');
        divStat.className = 'category-stat';
        divStat.innerHTML = `
            <div class="category-stat-number">${cantidad}</div>
            <div class="category-stat-name">${obtenerNombreCategoria(categoria)}</div>
        `;
        contenedorStats.appendChild(divStat);
    });
}

// ==========================================
// FUNCIONES DE UTILIDAD
// ==========================================

// Actualizar todas las vistas después de cambios
function actualizarTodasLasVistas() {
    productosFiltrados = [...productos];
    aplicarTodosFiltros();
    cargarTablaDeProductos();
    actualizarEstadisticasPanel();
}

// Filtrar productos en el panel de admin
function filtrarProductosAdmin() {
    cargarTablaDeProductos();
}

// Acortar texto para mostrar en tabla
function acortarTexto(texto, longitudMaxima) {
    if (texto.length <= longitudMaxima) return texto;
    return texto.substring(0, longitudMaxima) + '...';
}

// ==========================================
// FUNCIONES DE CONFIRMACIÓN
// ==========================================

// Mostrar modal de confirmación
function mostrarConfirmacion(titulo, mensaje, accionConfirmar) {
    const modal = document.getElementById('confirmationModal');
    const tituloElemento = document.getElementById('confirmationTitle');
    const mensajeElemento = document.getElementById('confirmationMessage');
    
    if (modal && tituloElemento && mensajeElemento) {
        tituloElemento.textContent = titulo;
        mensajeElemento.textContent = mensaje;
        accionPendiente = accionConfirmar;
        modal.classList.add('active');
    }
}

// Ejecutar la acción confirmada
function ejecutarAccionConfirmada() {
    if (accionPendiente) {
        accionPendiente();
        accionPendiente = null;
    }
    cerrarConfirmacion();
}

// Cerrar modal de confirmación
function cerrarConfirmacion() {
    const modal = document.getElementById('confirmationModal');
    if (modal) {
        modal.classList.remove('active');
        accionPendiente = null;
    }
}

// ==========================================
// FUNCIONES DE INICIALIZACIÓN
// ==========================================

// Configurar eventos del panel de administración
function configurarEventosAdmin() {
    // Botón de administración
    const botonAdmin = document.getElementById('adminBtn');
    const botonCerrar = document.getElementById('closeAdmin');
    const panelAdmin = document.getElementById('adminPanel');

    if (botonAdmin) botonAdmin.addEventListener('click', abrirPanelAdministracion);
    if (botonCerrar) botonCerrar.addEventListener('click', cerrarPanelAdministracion);
    if (panelAdmin) {
        panelAdmin.addEventListener('click', function(evento) {
            if (evento.target === panelAdmin) cerrarPanelAdministracion();
        });
    }

    // Pestañas del panel
    const botonesPestaña = document.querySelectorAll('.tab-btn');
    botonesPestaña.forEach(boton => {
        boton.addEventListener('click', function() {
            const pestaña = this.dataset.tab;
            cambiarPestañaPanel(pestaña);
        });
    });

    // Búsqueda en admin
    const campoBusquedaAdmin = document.getElementById('adminSearchInput');
    const filtroCategoria = document.getElementById('adminCategoryFilter');
    
    if (campoBusquedaAdmin) {
        campoBusquedaAdmin.addEventListener('input', esperarYEjecutar(filtrarProductosAdmin, 300));
    }
    if (filtroCategoria) {
        filtroCategoria.addEventListener('change', filtrarProductosAdmin);
    }

    // Formulario de producto
    const formularioProducto = document.getElementById('productForm');
    const botonCancelar = document.getElementById('cancelEdit');
    
    if (formularioProducto) formularioProducto.addEventListener('submit', manejarFormularioProducto);
    if (botonCancelar) botonCancelar.addEventListener('click', cancelarEdicionProducto);

    // Modal de confirmación
    const botonConfirmar = document.getElementById('confirmAction');
    const botonCancelarConfirmacion = document.getElementById('cancelAction');
    
    if (botonConfirmar) botonConfirmar.addEventListener('click', ejecutarAccionConfirmada);
    if (botonCancelarConfirmacion) botonCancelarConfirmacion.addEventListener('click', cerrarConfirmacion);
}

// Inicializar el panel de administración
function inicializarPanelAdmin() {
    console.log('🔧 Inicializando panel de administración...');
    
    // Inicializar el siguiente ID de producto
    inicializarSiguienteId();
    
    configurarEventosAdmin();
    
    // Verificar que los elementos existan
    const formularioProducto = document.getElementById('productForm');
    const botonSubmit = document.querySelector('#productForm button[type="submit"]');
    
    console.log('📋 Formulario encontrado:', !!formularioProducto);
    console.log('🔘 Botón submit encontrado:', !!botonSubmit);
    
    if (formularioProducto) {
        console.log('✅ Event listener agregado al formulario');
    } else {
        console.error('❌ No se encontró el formulario #productForm');
    }
    
    // Agregar test de click directo al botón
    if (botonSubmit) {
        botonSubmit.addEventListener('click', function(e) {
            console.log('🖱️ Click detectado en botón submit');
        });
    }
    
    console.log('⚙️ Panel de administración inicializado');
}

// Función de prueba para debug (simplificada)
function testAgregarProductoSimple() {
    console.log('🧪 Iniciando test simple de agregar producto...');
    
    try {
        // Llenar formulario con datos de prueba válidos
        document.getElementById('productName').value = 'Producto Prueba ' + Date.now();
        document.getElementById('productCategory').value = 'herramientas';
        document.getElementById('productPrice').value = '25.99';
        document.getElementById('productDescription').value = 'Descripción de prueba válida';
        document.getElementById('productIcon').value = '🧪';
        document.getElementById('productStock').value = '10';
        document.getElementById('productRating').value = '4.0';
        document.getElementById('productReviews').value = '0';
        document.getElementById('productFeatured').checked = false;
        
        console.log('📝 Formulario llenado con datos válidos');
        
        // Obtener datos directamente
        const datos = obtenerDatosFormularioBasicos();
        console.log('📦 Datos obtenidos:', datos);
        
        // Validar
        const errores = validarDatosProducto(datos);
        if (errores.length > 0) {
            console.error('❌ Errores de validación:', errores);
            return;
        }
        
        // Crear producto directamente
        const nuevoProducto = crearNuevoProducto(datos);
        if (nuevoProducto) {
            console.log('✅ Producto creado exitosamente:', nuevoProducto);
            mostrarMensajeAdmin('✅ Test exitoso: Producto agregado', 'success');
        }
        
    } catch (error) {
        console.error('❌ Error en test:', error);
        mostrarMensajeAdmin('❌ Error en test: ' + error.message, 'error');
    }
}

// Hacer las funciones de prueba disponibles globalmente
window.testAgregarProductoSimple = testAgregarProductoSimple;

// Inicialización automática cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    // Esperar un poco para asegurar que todos los scripts estén cargados
    setTimeout(() => {
        console.log('🔄 Inicializando sistema de administración...');
        
        // Verificar que productos esté disponible
        if (typeof productos !== 'undefined') {
            console.log('✅ Productos disponibles:', productos.length);
            inicializarSiguienteId();
        } else {
            console.warn('⚠️ Productos no disponible, usando valores por defecto');
            siguienteIdProducto = 21;
        }
        
        console.log('✅ Sistema de administración listo');
    }, 100);
});

// ==========================================
// GESTIÓN DE CALIFICACIONES Y RESEÑAS
// ==========================================

// Cargar la gestión de calificaciones
function cargarGestionCalificaciones() {
    const cuerpoTabla = document.getElementById('ratingsTableBody');
    if (!cuerpoTabla) return;
    
    cuerpoTabla.innerHTML = '';
    
    const productosFiltrados = obtenerProductosFiltradosCalificaciones();
    
    if (productosFiltrados.length === 0) {
        cuerpoTabla.innerHTML = `
            <tr>
                <td colspan="6" style="text-align: center; padding: 2rem; color: var(--text-light);">
                    <i class="fas fa-star" style="font-size: 2rem; margin-bottom: 0.5rem;"></i>
                    <br>No hay productos que mostrar
                </td>
            </tr>
        `;
        return;
    }
    
    productosFiltrados.forEach(producto => {
        const fila = crearFilaCalificacion(producto);
        cuerpoTabla.appendChild(fila);
    });
    
    // Configurar eventos de calificaciones
    configurarEventosCalificaciones();
}

// Crear fila para la tabla de calificaciones
function crearFilaCalificacion(producto) {
    const fila = document.createElement('tr');
    const nivelCalificacion = obtenerNivelCalificacion(producto.calificacion);
    
    fila.innerHTML = `
        <td>
            <div class="product-name-cell">
                <div class="admin-product-icon">
                    <img src="${producto.imagen}" 
                         alt="${producto.nombre}" 
                         onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
                         style="width: 40px; height: 40px; object-fit: contain; border-radius: 4px;">
                    <div class="emoji-fallback" style="display: none; font-size: 1.5rem; width: 40px; height: 40px; align-items: center; justify-content: center;">
                        ${producto.imagenFallback || '📦'}
                    </div>
                </div>
                <div>
                    <div class="product-name">${producto.nombre}</div>
                    <div class="product-description">${acortarTexto(producto.descripcion, 30)}</div>
                </div>
            </div>
        </td>
        <td>
            <div class="rating-current">
                <div class="rating-stars-display">${crearEstrellas(producto.calificacion)}</div>
                <div class="rating-number ${nivelCalificacion}">${producto.calificacion}</div>
            </div>
        </td>
        <td>
            <div class="reviews-count">${producto.reseñas} reseñas</div>
        </td>
        <td>
            <div class="rating-input-container">
                <select class="rating-select" id="newRating-${producto.id}">
                    <option value="1.0">⭐ 1.0</option>
                    <option value="1.5">⭐ 1.5</option>
                    <option value="2.0">⭐⭐ 2.0</option>
                    <option value="2.5">⭐⭐ 2.5</option>
                    <option value="3.0">⭐⭐⭐ 3.0</option>
                    <option value="3.5">⭐⭐⭐ 3.5</option>
                    <option value="4.0">⭐⭐⭐⭐ 4.0</option>
                    <option value="4.5">⭐⭐⭐⭐ 4.5</option>
                    <option value="5.0">⭐⭐⭐⭐⭐ 5.0</option>
                </select>
            </div>
        </td>
        <td>
            <div class="rating-input-container">
                <input type="number" class="reviews-input" id="newReviews-${producto.id}" 
                       min="0" value="${producto.reseñas}" placeholder="Reseñas">
            </div>
        </td>
        <td>
            <button class="update-rating-btn" onclick="actualizarCalificacionProducto(${producto.id})">
                <i class="fas fa-star"></i> Actualizar
            </button>
        </td>
    `;
    
    // Seleccionar la calificación actual
    setTimeout(() => {
        const selectCalificacion = document.getElementById(`newRating-${producto.id}`);
        if (selectCalificacion) {
            selectCalificacion.value = producto.calificacion.toString();
        }
    }, 0);
    
    return fila;
}

// Obtener productos filtrados para calificaciones
function obtenerProductosFiltradosCalificaciones() {
    const textoBusqueda = document.getElementById('ratingSearchInput')?.value.toLowerCase() || '';
    const categoriaFiltro = document.getElementById('ratingCategoryFilter')?.value || '';
    const nivelFiltro = document.getElementById('ratingLevelFilter')?.value || '';
    
    return productos.filter(producto => {
        const coincideBusqueda = !textoBusqueda || 
            producto.nombre.toLowerCase().includes(textoBusqueda) ||
            producto.descripcion.toLowerCase().includes(textoBusqueda);
        
        const coincideCategoria = !categoriaFiltro || producto.categoria === categoriaFiltro;
        
        let coincideNivel = true;
        if (nivelFiltro) {
            switch (nivelFiltro) {
                case 'low':
                    coincideNivel = producto.calificacion >= 1.0 && producto.calificacion <= 2.0;
                    break;
                case 'medium':
                    coincideNivel = producto.calificacion > 2.0 && producto.calificacion <= 3.5;
                    break;
                case 'high':
                    coincideNivel = producto.calificacion > 3.5 && producto.calificacion <= 5.0;
                    break;
            }
        }
        
        return coincideBusqueda && coincideCategoria && coincideNivel;
    });
}

// Actualizar calificación de un producto específico
function actualizarCalificacionProducto(idProducto) {
    const nuevaCalificacion = document.getElementById(`newRating-${idProducto}`)?.value;
    const nuevasReseñas = document.getElementById(`newReviews-${idProducto}`)?.value;
    
    if (!nuevaCalificacion || !nuevasReseñas) {
        mostrarMensaje('❌ Por favor completa todos los campos', 'error');
        return;
    }
    
    const producto = buscarProductoPorId(idProducto);
    if (!producto) {
        mostrarMensaje('❌ Producto no encontrado', 'error');
        return;
    }
    
    const calificacionAnterior = producto.calificacion;
    const reseñasAnteriores = producto.reseñas;
    
    // Actualizar producto
    producto.calificacion = parseFloat(nuevaCalificacion);
    producto.reseñas = parseInt(nuevasReseñas);
    
    // Guardar cambios
    guardarProductosEnMemoria();
    actualizarTodasLasVistas();
    cargarGestionCalificaciones();
    
    mostrarMensaje(
        `⭐ Calificación actualizada: ${producto.nombre}\n` +
        `Anterior: ${calificacionAnterior} ⭐ → Nuevo: ${producto.calificacion} ⭐\n` +
        `Reseñas: ${reseñasAnteriores} → ${producto.reseñas}`
    );
}

// Aplicar calificación masiva
function aplicarCalificacionMasiva() {
    const calificacion = prompt(
        '⭐ CALIFICACIÓN MASIVA\n\n' +
        'Ingresa la calificación a aplicar a todos los productos visibles:\n' +
        '(Valores válidos: 1.0 a 5.0)'
    );
    
    if (!calificacion) return;
    
    const calificacionNum = parseFloat(calificacion);
    if (isNaN(calificacionNum) || calificacionNum < 1.0 || calificacionNum > 5.0) {
        mostrarMensaje('❌ Calificación inválida. Debe ser entre 1.0 y 5.0', 'error');
        return;
    }
    
    const productosVisibles = obtenerProductosFiltradosCalificaciones();
    let productosActualizados = 0;
    
    productosVisibles.forEach(producto => {
        producto.calificacion = calificacionNum;
        productosActualizados++;
    });
    
    if (productosActualizados > 0) {
        guardarProductosEnMemoria();
        actualizarTodasLasVistas();
        cargarGestionCalificaciones();
        mostrarMensaje(`⭐ ${productosActualizados} productos actualizados con calificación ${calificacionNum}`);
    }
}

// Simular reseñas aleatorias
function simularReseñasAleatorias() {
    const confirmar = confirm(
        '🎲 GENERAR RESEÑAS ALEATORIAS\n\n' +
        '¿Quieres generar reseñas aleatorias para todos los productos?\n' +
        'Esto asignará entre 10 y 500 reseñas a cada producto.'
    );
    
    if (!confirmar) return;
    
    let productosActualizados = 0;
    
    productos.forEach(producto => {
        // Generar número aleatorio de reseñas entre 10 y 500
        const nuevasReseñas = Math.floor(Math.random() * 490) + 10;
        producto.reseñas = nuevasReseñas;
        productosActualizados++;
    });
    
    guardarProductosEnMemoria();
    actualizarTodasLasVistas();
    cargarGestionCalificaciones();
    mostrarMensaje(`🎲 ${productosActualizados} productos actualizados con reseñas aleatorias`);
}

// Resetear todas las calificaciones
function resetearCalificaciones() {
    const confirmar = confirm(
        '⚠️ RESETEAR CALIFICACIONES\n\n' +
        '¿Estás seguro de que quieres resetear todas las calificaciones?\n' +
        'Esto establecerá todas las calificaciones a 4.0 estrellas\n' +
        'y las reseñas a valores por defecto.\n\n' +
        'Esta acción NO se puede deshacer.'
    );
    
    if (!confirmar) return;
    
    let productosActualizados = 0;
    
    productos.forEach(producto => {
        producto.calificacion = 4.0;
        producto.reseñas = Math.floor(Math.random() * 100) + 20; // Entre 20 y 120
        productosActualizados++;
    });
    
    guardarProductosEnMemoria();
    actualizarTodasLasVistas();
    cargarGestionCalificaciones();
    mostrarMensaje(`🔄 ${productosActualizados} productos reseteados a calificación 4.0`);
}

// Obtener nivel de calificación (para estilos CSS)
function obtenerNivelCalificacion(calificacion) {
    if (calificacion <= 2.0) return 'rating-level-low';
    if (calificacion <= 3.5) return 'rating-level-medium';
    return 'rating-level-high';
}

// Configurar eventos específicos de calificaciones
function configurarEventosCalificaciones() {
    // Filtros de calificaciones
    const campoBusquedaCalificacion = document.getElementById('ratingSearchInput');
    const filtroCategoriaCalificacion = document.getElementById('ratingCategoryFilter');
    const filtroNivelCalificacion = document.getElementById('ratingLevelFilter');
    
    if (campoBusquedaCalificacion) {
        campoBusquedaCalificacion.addEventListener('input', esperarYEjecutar(cargarGestionCalificaciones, 300));
    }
    if (filtroCategoriaCalificacion) {
        filtroCategoriaCalificacion.addEventListener('change', cargarGestionCalificaciones);
    }
    if (filtroNivelCalificacion) {
        filtroNivelCalificacion.addEventListener('change', cargarGestionCalificaciones);
    }
}