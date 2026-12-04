// ===== Catálogo =====
// Cada producto tiene un id que coincide con el enlace de products.html (producto.html?id=...)
// Los textos de descripción son de ejemplo: cámbialos por los tuyos.
const PRODUCTOS = [
    {
        id: 'agenda-negocio',
        nombre: 'Agenda de negocio',
        precio: 29.99,
        foto: 'images/agenda-negocio.jpg',
        descripcion: 'Agenda con la portada personalizada con el logo y los colores de tu negocio. Ideal para organizar clientes, citas y pendientes.',
        detalles: ['Portada personalizada con tu logo', 'Encuadernación en espiral', 'Cierre con banda elástica']
    },
    {
        id: 'libreta-hilo',
        nombre: 'Libreta de Hilo',
        precio: 19.99,
        foto: 'images/libreta-hilo.jpg',
        descripcion: 'Libreta cosida con hilo y portada a todo color con tu nombre. Perfecta para regalar o para tus apuntes diarios.',
        detalles: ['Portada a todo color', 'Cosida con hilo', 'Con tu nombre en la portada']
    },
    {
        id: 'wedding-planner',
        nombre: 'Wedding Planner',
        precio: 39.99,
        foto: 'images/wedding-planner.jpg',
        descripcion: 'Planner para organizar cada detalle de la boda, con la portada personalizada con los nombres de los novios.',
        detalles: ['Portada con los nombres de los novios', 'Espiral dorado', 'Esquineros decorativos']
    },
    {
        id: 'agenda',
        nombre: 'Agenda',
        precio: 24.99,
        foto: 'images/agenda.jpg',
        descripcion: 'Agenda de portada brillante con banda elástica, personalizada con el logo o el nombre de tu marca.',
        detalles: ['Portada con acabado holográfico', 'Espiral blanco', 'Banda elástica y esquineros metálicos']
    },
    {
        id: 'libreta',
        nombre: 'Libreta',
        precio: 14.99,
        foto: 'images/libreta.jpg',
        descripcion: 'Libreta con portada ilustrada a todo color y nombre personalizado.',
        detalles: ['Diseño ilustrado a todo color', 'Encuadernación en espiral dorado', 'Nombre en la portada']
    },
    {
        id: 'agenda-negocio-2',
        nombre: 'Agenda de negocio',
        precio: 29.99,
        foto: 'images/agenda-negocio-2.jpg',
        descripcion: 'Agenda de negocio con portada floral y el logo de tu marca.',
        detalles: ['Portada con diseño floral', 'Espiral de color cobre', 'Tu logo en la portada']
    }
];

// ===== Buscar el producto que se pidió en la dirección (?id=...) =====
const parametros = new URLSearchParams(window.location.search);
const idPedido = parametros.get('id');

let producto = null;
PRODUCTOS.forEach(function (candidato) {
    if (candidato.id === idPedido) {
        producto = candidato;
    }
});

// ===== Elementos de la página =====
const detalleContenido = document.getElementById('detalleContenido');
const noEncontrado = document.getElementById('noEncontrado');

if (producto === null) {
    // El id no existe: mostramos un aviso en vez de la página vacía
    detalleContenido.hidden = true;
    noEncontrado.hidden = false;
} else {
    const detalleFoto = document.getElementById('detalleFoto');
    const detalleLista = document.getElementById('detalleLista');
    const cantidadTexto = document.getElementById('cantidadProducto');
    const botonMenos = document.getElementById('menos');
    const botonMas = document.getElementById('mas');
    const botonAgregar = document.getElementById('agregarCarrito');
    const botonComprar = document.getElementById('comprarAhora');
    const mensajeAgregado = document.getElementById('mensajeAgregado');

    // Llenar la página con los datos del producto
    document.title = producto.nombre + ' | Kreativa';
    detalleFoto.src = producto.foto;
    detalleFoto.alt = producto.nombre;
    detalleFoto.title = producto.nombre;
    document.getElementById('detalleNombre').textContent = producto.nombre;
    document.getElementById('detallePrecio').textContent = formatear(producto.precio);
    document.getElementById('detalleDescripcion').textContent = producto.descripcion;

    producto.detalles.forEach(function (detalle) {
        const li = document.createElement('li');
        li.textContent = detalle;
        detalleLista.appendChild(li);
    });

    // Cantidad
    let cantidad = 1;

    botonMenos.addEventListener('click', function () {
        if (cantidad > 1) {
            cantidad = cantidad - 1;
            cantidadTexto.textContent = cantidad;
        }
    });

    botonMas.addEventListener('click', function () {
        if (cantidad < 20) {
            cantidad = cantidad + 1;
            cantidadTexto.textContent = cantidad;
        }
    });

    // Armar el artículo que va al carrito
    function crearArticulo() {
        return {
            id: producto.id,
            tipo: 'producto',
            nombre: producto.nombre,
            foto: producto.foto,
            precio: producto.precio,
            cantidad: cantidad
        };
    }

    botonAgregar.addEventListener('click', function () {
        agregarAlCarrito(crearArticulo());
        mensajeAgregado.hidden = false;
    });

    botonComprar.addEventListener('click', function () {
        agregarAlCarrito(crearArticulo());
        window.location.href = 'finaliza-pedido.html';
    });
}
