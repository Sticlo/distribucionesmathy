// ==========================================
// DATOS DE LA FERRETERÍA - PRODUCTOS
// ==========================================
// Este archivo contiene todos los productos de la ferretería
// Los estudiantes pueden agregar o modificar productos aquí

// Lista de productos disponibles en la ferretería
const productosIniciales = [
    // HERRAMIENTAS - Todo lo que necesitas para trabajar
    {
        id: 1,
        nombre: "Taladro Eléctrico Profesional",
        categoria: "herramientas",
        precio: 89.99,
        descripcion: "Taladro eléctrico de alta potencia con múltiples velocidades y mandril de 13mm",
        imagen: "imagenes/productos/producto-1.png",
        imagenFallback: "🔨", // Emoji como respaldo si no carga la imagen
        calificacion: 4.5,
        reseñas: 124,
        stock: 15,
        esDestacado: true
    },
    {
        id: 2,
        nombre: "Martillo de Carpintero",
        categoria: "herramientas",
        precio: 24.99,
        descripcion: "Martillo tradicional con mango de madera y cabeza de acero forjado",
        imagen: "imagenes/productos/producto-2.png",
        imagenFallback: "🔨",
        calificacion: 4.8,
        reseñas: 89,
        stock: 25,
        esDestacado: false
    },
    {
        id: 3,
        nombre: "Juego de Destornilladores",
        categoria: "herramientas",
        precio: 34.99,
        descripcion: "Set completo de 12 destornilladores de diferentes medidas y tipos",
        imagen: "imagenes/productos/producto-3.png",
        imagenFallback: "🪛",
        calificacion: 4.3,
        reseñas: 67,
        stock: 20,
        esDestacado: true
    },
    {
        id: 4,
        nombre: "Sierra Circular",
        categoria: "herramientas",
        precio: 156.50,
        descripcion: "Sierra circular eléctrica para cortes precisos en madera y materiales",
        imagen: "imagenes/productos/producto-4.png",
        imagenFallback: "⚙️",
        calificacion: 4.6,
        reseñas: 45,
        stock: 8,
        esDestacado: false
    },
    {
        id: 5,
        nombre: "Llave Inglesa Ajustable",
        categoria: "herramientas",
        precio: 18.75,
        descripcion: "Llave inglesa ajustable de 10 pulgadas con agarre antideslizante",
        imagen: "imagenes/productos/producto-5.png",
        imagenFallback: "🔧",
        calificacion: 4.4,
        reseñas: 156,
        stock: 30,
        esDestacado: false
    },

    // MATERIALES - Para construcción y reparaciones
    {
        id: 6,
        nombre: "Cemento Portland",
        categoria: "materiales",
        precio: 12.50,
        descripcion: "Saco de cemento Portland de 50kg para construcción y obras",
        imagen: "imagenes/productos/producto-6.png",
        imagenFallback: "🏗️",
        calificacion: 4.2,
        reseñas: 78,
        stock: 100,
        esDestacado: false
    },
    {
        id: 7,
        nombre: "Ladrillos Rojos",
        categoria: "materiales",
        precio: 0.85,
        descripcion: "Ladrillo rojo tradicional para construcción (precio por unidad)",
        imagen: "imagenes/productos/producto-7.png",
        imagenFallback: "🧱",
        calificacion: 4.0,
        reseñas: 234,
        stock: 500,
        esDestacado: false
    },
    {
        id: 8,
        nombre: "Varillas de Hierro",
        categoria: "materiales",
        precio: 45.00,
        descripcion: "Varilla de hierro corrugado de 12mm x 6m para estructura",
        imagen: "imagenes/productos/producto-8.png",
        imagenFallback: "⚡",
        calificacion: 4.7,
        reseñas: 92,
        stock: 50,
        esDestacado: true
    },

    // JARDÍN - Para cuidar tu jardín
    {
        id: 9,
        nombre: "Cortacésped Eléctrico",
        categoria: "jardin",
        precio: 299.99,
        descripcion: "Cortacésped eléctrico con bolsa recolectora y múltiples alturas",
        imagen: "imagenes/productos/producto-9.png",
        imagenFallback: "🌱",
        calificacion: 4.5,
        reseñas: 56,
        stock: 12,
        esDestacado: true
    },
    {
        id: 10,
        nombre: "Manguera de Jardín",
        categoria: "jardin",
        precio: 28.50,
        descripcion: "Manguera flexible de 15 metros con boquilla incluida",
        imagen: "imagenes/productos/producto-10.png",
        imagenFallback: "🌿",
        calificacion: 4.1,
        reseñas: 143,
        stock: 25,
        esDestacado: false
    },
    {
        id: 11,
        nombre: "Pala de Jardín",
        categoria: "jardin",
        precio: 15.99,
        descripcion: "Pala resistente con mango ergonómico para jardinería",
        imagen: "imagenes/productos/producto-11.png",
        imagenFallback: "🌱",
        calificacion: 4.3,
        reseñas: 87,
        stock: 35,
        esDestacado: false
    },

    // PINTURA - Para darle color a tus proyectos
    {
        id: 12,
        nombre: "Pintura Látex Interior",
        categoria: "pintura",
        precio: 32.99,
        descripcion: "Pintura látex lavable para interiores, cubeta de 4 litros",
        imagen: "imagenes/productos/producto-12.png",
        imagenFallback: "🎨",
        calificacion: 4.4,
        reseñas: 178,
        stock: 40,
        esDestacado: false
    },
    {
        id: 13,
        nombre: "Rodillo con Bandeja",
        categoria: "pintura",
        precio: 19.99,
        descripcion: "Kit completo de rodillo profesional con bandeja antiderrame",
        imagen: "imagenes/productos/producto-13.png",
        imagenFallback: "🖌️",
        calificacion: 4.2,
        reseñas: 112,
        stock: 22,
        esDestacado: true
    },
    {
        id: 14,
        nombre: "Brochas Profesionales",
        categoria: "pintura",
        precio: 24.50,
        descripcion: "Set de 5 brochas de diferentes tamaños para acabados precisos",
        imagen: "imagenes/productos/producto-14.png",
        imagenFallback: "🖼️",
        calificacion: 4.6,
        reseñas: 95,
        stock: 18,
        esDestacado: false
    },

    // ELÉCTRICO - Para instalaciones eléctricas
    {
        id: 15,
        nombre: "Cable Eléctrico THW",
        categoria: "electrico",
        precio: 2.80,
        descripcion: "Cable eléctrico THW calibre 12 (precio por metro)",
        imagen: "imagenes/productos/producto-15.png",
        imagenFallback: "⚡",
        calificacion: 4.3,
        reseñas: 267,
        stock: 1000,
        esDestacado: false
    },
    {
        id: 16,
        nombre: "Interruptor Simple",
        categoria: "electrico",
        precio: 8.99,
        descripcion: "Interruptor simple con placa incluida, color blanco",
        imagen: "imagenes/productos/producto-16.png",
        imagenFallback: "🔌",
        calificacion: 4.1,
        reseñas: 89,
        stock: 75,
        esDestacado: false
    },
    {
        id: 17,
        nombre: "Multímetro Digital",
        categoria: "electrico",
        precio: 45.99,
        descripcion: "Multímetro digital profesional con múltiples funciones",
        imagen: "imagenes/productos/producto-17.png",
        imagenFallback: "📟",
        calificacion: 4.7,
        reseñas: 134,
        stock: 15,
        esDestacado: true
    },

    // PLOMERÍA - Para arreglos de agua y desagüe
    {
        id: 18,
        nombre: "Tubería PVC",
        categoria: "plomeria",
        precio: 8.50,
        descripcion: "Tubería PVC de 4 pulgadas x 3 metros para desagüe",
        imagen: "imagenes/productos/producto-18.png",
        imagenFallback: "🔧",
        calificacion: 4.2,
        reseñas: 156,
        stock: 80,
        esDestacado: false
    },
    {
        id: 19,
        nombre: "Llave de Paso",
        categoria: "plomeria",
        precio: 16.75,
        descripcion: "Llave de paso de 1/2 pulgada con rosca NPT",
        imagen: "imagenes/productos/producto-19.png",
        imagenFallback: "🚿",
        calificacion: 4.5,
        reseñas: 98,
        stock: 42,
        esDestacado: false
    },
    {
        id: 20,
        nombre: "Kit de Conexiones",
        categoria: "plomeria",
        precio: 23.99,
        descripcion: "Kit completo de conexiones y codos para plomería básica",
        imagen: "imagenes/productos/producto-20.png",
        imagenFallback: "🔩",
        calificacion: 4.4,
        reseñas: 76,
        stock: 28,
        esDestacado: true
    }
];

// Categorías disponibles en la ferretería
const categorias = [
    { id: 'herramientas', nombre: 'Herramientas', icono: '🔨', descripcion: 'Eléctricas y manuales' },
    { id: 'materiales', nombre: 'Materiales', icono: '🧱', descripcion: 'Construcción y acabados' },
    { id: 'jardin', nombre: 'Jardín', icono: '🌱', descripcion: 'Equipos y accesorios' },
    { id: 'pintura', nombre: 'Pintura', icono: '🎨', descripcion: 'Pinturas y brochas' },
    { id: 'electrico', nombre: 'Eléctrico', icono: '⚡', descripcion: 'Cables y accesorios' },
    { id: 'plomeria', nombre: 'Plomería', icono: '🚿', descripcion: 'Tuberías y conexiones' }
];

// Información de la ferretería
const informacionTienda = {
    nombre: "Distribuciones Mathy",
    eslogan: "Tu distribuidor de confianza",
    telefono: "304 675 1224",
    email: "info@distribucionesmathy.com",
    direccion: "Calle Principal, Colombia",
    horario: "Lun - Sáb: 8:00 AM - 6:00 PM",
    logo: "imagenes/logo-mathy.png",
    logoFallback: "🏪"
};
