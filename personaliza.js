// ===== Precio base (cámbialo por el tuyo) =====
const PRECIO_BASE = 24.99;

// ===== Elementos de la página =====

const portada = document.getElementById('portada');
const espiral = document.getElementById('espiral');
const nombrePreview = document.getElementById('nombrePreview');
const precioTexto = document.getElementById('precio');
const inputNombre = document.getElementById('nombre');
const botonAgregar = document.getElementById('agregar');
const botonesPortada = document.querySelectorAll('.portada-opcion');
const botonesColor = document.querySelectorAll('.color-opcion');
const extras = document.querySelectorAll('.extra input');

// ===== Lo que el cliente ha elegido hasta ahora =====

const eleccion = {
    portadaClase: 'portada-gingham',
    portadaNombre: 'Gingham rosa',
    espiralColor: '#d9a441',
    espiralNombre: 'Dorado',
    nombre: ''
};

// ===== Precio =====
function calcularPrecio() {
    let total = PRECIO_BASE;
    extras.forEach(function (extra) {
        if (extra.checked) {
            total = total + Number(extra.dataset.precio);
        }
    });
    return total;
}

function mostrarPrecio() {
    precioTexto.textContent = '$' + calcularPrecio().toFixed(2);
}

// ===== 1. Elegir la portada =====
botonesPortada.forEach(function (boton) {
    boton.addEventListener('click', function () {
        
        botonesPortada.forEach(function (otro) {
            otro.classList.remove('activo');
        });
        boton.classList.add('activo');

        
        portada.className = 'libreta-portada ' + boton.dataset.portada;

        eleccion.portadaClase = boton.dataset.portada;
        eleccion.portadaNombre = boton.dataset.nombre;
    });
});

// ===== 2. Elegir el color del espiral =====
botonesColor.forEach(function (boton) {
    boton.addEventListener('click', function () {
        botonesColor.forEach(function (otro) {
            otro.classList.remove('activo');
        });
        boton.classList.add('activo');

        // Los anillos usan "currentColor", así que basta con cambiar el color del contenedor
        espiral.style.color = boton.style.backgroundColor;

        eleccion.espiralColor = boton.style.backgroundColor;
        eleccion.espiralNombre = boton.dataset.nombre;
    });
});

// ===== 3. Escribir el nombre =====
inputNombre.addEventListener('input', function () {
    const texto = inputNombre.value.trim();
    // Si no hay texto, la libreta muestra el ejemplo
    nombrePreview.textContent = texto || 'Mi Libreta ♡';
    eleccion.nombre = texto;
});

// ===== 4. Extras (actualizan el precio) =====
extras.forEach(function (extra) {
    extra.addEventListener('change', mostrarPrecio);
});

// ===== Agregar al carrito =====
botonAgregar.addEventListener('click', function () {
    const extrasElegidos = [];
    extras.forEach(function (extra) {
        if (extra.checked) {
            extrasElegidos.push({
                nombre: extra.value,
                precio: Number(extra.dataset.precio)
            });
        }
    });

    // Este artículo se suma al carrito (que vive en carrito.js)
    const articulo = {
        id: 'personalizada-' + Date.now(), // un id único para cada libreta
        tipo: 'personalizado',
        nombre: 'Libreta personalizada',
        portadaClase: eleccion.portadaClase,
        portadaNombre: eleccion.portadaNombre,
        espiralColor: eleccion.espiralColor,
        espiralNombre: eleccion.espiralNombre,
        nombrePortada: eleccion.nombre,
        extras: extrasElegidos,
        precio: calcularPrecio(),
        cantidad: 1
    };

    agregarAlCarrito(articulo);
    window.location.href = 'finaliza-pedido.html';
});

mostrarPrecio();