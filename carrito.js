// ===== Este archivo lo usan TODAS las páginas =====
// Aquí vive todo lo que tiene que ver con el carrito, para no repetir código en cada página.

// ===== Datos compartidos =====
const CLAVE_CARRITO = 'kreativaCarrito';
const CLAVE_DATOS = 'kreativaDatos';
const CLAVE_PEDIDO = 'kreativaUltimoPedido';
const ENVIO = 5.99; // cámbialo por tu costo de envío

// ===== Leer y guardar el carrito =====
// El carrito es una lista (array) de artículos guardada en localStorage.
function leerCarrito() {
    try {
        const guardado = localStorage.getItem(CLAVE_CARRITO);
        if (guardado) {
            return JSON.parse(guardado);
        }
    } catch (error) {
        // Si el navegador no deja leer, tratamos el carrito como vacío
    }
    return [];
}

function guardarCarrito(carrito) {
    try {
        localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
    } catch (error) {
        alert('No se pudo guardar el carrito en este navegador.');
    }
    actualizarContador();
}

function agregarAlCarrito(item) {
    const carrito = leerCarrito();

    // Si es un producto del catálogo y ya está en el carrito, solo se suma la cantidad
    let existente = null;
    if (item.tipo === 'producto') {
        carrito.forEach(function (articulo) {
            if (articulo.id === item.id) {
                existente = articulo;
            }
        });
    }

    if (existente) {
        existente.cantidad = Math.min(existente.cantidad + item.cantidad, 20);
    } else {
        carrito.push(item);
    }

    guardarCarrito(carrito);
}

function vaciarCarrito() {
    try {
        localStorage.removeItem(CLAVE_CARRITO);
    } catch (error) {
        // no pasa nada
    }
    actualizarContador();
}

// ===== Cuentas =====
function contarArticulos(carrito) {
    let total = 0;
    carrito.forEach(function (articulo) {
        total = total + articulo.cantidad;
    });
    return total;
}

function calcularSubtotal(carrito) {
    let total = 0;
    carrito.forEach(function (articulo) {
        total = total + articulo.precio * articulo.cantidad;
    });
    return total;
}

function calcularEnvio(carrito) {
    // Si el carrito está vacío no se cobra envío
    return carrito.length > 0 ? ENVIO : 0;
}

function calcularTotal(carrito) {
    return calcularSubtotal(carrito) + calcularEnvio(carrito);
}

function formatear(numero) {
    return '$' + numero.toFixed(2);
}

// ===== El numerito del carrito en el menú =====
function actualizarContador() {
    const contador = document.getElementById('carritoContador');
    if (!contador) {
        return;
    }
    const cantidad = contarArticulos(leerCarrito());
    contador.textContent = cantidad;
    contador.hidden = cantidad === 0;
}

// ===== Dibujar artículos =====
// Se usa createElement + textContent (y no innerHTML) para que lo que escribe el cliente
// nunca se interprete como código HTML.

// La imagen del artículo: foto si es un producto, libreta dibujada con CSS si es personalizado
function crearMiniatura(item) {
    if (item.tipo === 'personalizado') {
        const libreta = document.createElement('div');
        libreta.className = 'libreta libreta-mini';

        const espiral = document.createElement('div');
        espiral.className = 'libreta-espiral';
        espiral.style.color = item.espiralColor;
        for (let i = 0; i < 7; i++) {
            const anillo = document.createElement('span');
            anillo.className = 'anillo';
            espiral.appendChild(anillo);
        }

        const portada = document.createElement('div');
        portada.className = 'libreta-portada ' + item.portadaClase;
        if (item.nombrePortada) {
            const nombre = document.createElement('p');
            nombre.className = 'libreta-nombre';
            nombre.textContent = item.nombrePortada;
            portada.appendChild(nombre);
        }

        libreta.appendChild(espiral);
        libreta.appendChild(portada);
        return libreta;
    }

    const foto = document.createElement('img');
    foto.src = item.foto;
    foto.alt = item.nombre;
    foto.title = item.nombre;
    foto.width = 80;
    foto.className = 'articulo-foto';
    return foto;
}

// Las líneas de detalle (solo tienen las libretas personalizadas)
function detallesDelItem(item) {
    const detalles = [];
    if (item.tipo === 'personalizado') {
        detalles.push('Portada: ' + item.portadaNombre);
        detalles.push('Espiral: ' + item.espiralNombre);
        detalles.push('Nombre: ' + (item.nombrePortada || 'Sin nombre'));
        if (item.extras.length > 0) {
            const nombres = [];
            item.extras.forEach(function (extra) {
                nombres.push(extra.nombre);
            });
            detalles.push('Extras: ' + nombres.join(', '));
        }
    }
    return detalles;
}

// La lista compacta que sale en el resumen de Datos, Pago y Confirmación
function pintarLineasResumen(contenedor, items) {
    contenedor.textContent = '';

    items.forEach(function (item) {
        const linea = document.createElement('div');
        linea.className = 'resumen-articulo';
        linea.appendChild(crearMiniatura(item));

        const texto = document.createElement('div');
        texto.className = 'resumen-articulo-texto';

        const nombre = document.createElement('p');
        nombre.className = 'resumen-articulo-nombre';
        nombre.textContent = item.nombre;
        texto.appendChild(nombre);

        const cantidad = document.createElement('p');
        cantidad.className = 'resumen-articulo-detalle';
        cantidad.textContent = 'Cantidad: ' + item.cantidad;
        texto.appendChild(cantidad);

        linea.appendChild(texto);

        const precio = document.createElement('p');
        precio.className = 'articulo-precio';
        precio.textContent = formatear(item.precio * item.cantidad);
        linea.appendChild(precio);

        contenedor.appendChild(linea);
    });
}

// Escribe Subtotal, Envío y Total en los elementos con id "subtotal", "envio" y "total"
function pintarTotales(items) {
    const subtotal = document.getElementById('subtotal');
    const envio = document.getElementById('envio');
    const total = document.getElementById('total');

    if (subtotal) {
        subtotal.textContent = formatear(calcularSubtotal(items));
    }
    if (envio) {
        envio.textContent = formatear(calcularEnvio(items));
    }
    if (total) {
        total.textContent = formatear(calcularTotal(items));
    }
}

// ===== Datos del cliente =====
function leerDatos() {
    try {
        const guardado = localStorage.getItem(CLAVE_DATOS);
        if (guardado) {
            return JSON.parse(guardado);
        }
    } catch (error) {
        // sin datos guardados
    }
    return null;
}

function textoDireccion(datos) {
    let direccion = datos.direccion;
    if (datos.direccion2) {
        direccion = direccion + ', ' + datos.direccion2;
    }
    return direccion + ', ' + datos.ciudad + ', ' + datos.estado + ' ' + datos.zip;
}

// Agrega una fila "Etiqueta: valor" dentro de un contenedor
function agregarDato(contenedor, etiqueta, valor) {
    const fila = document.createElement('p');
    fila.className = 'dato';

    const nombre = document.createElement('span');
    nombre.className = 'dato-etiqueta';
    nombre.textContent = etiqueta;

    const contenido = document.createElement('span');
    contenido.textContent = valor;

    fila.appendChild(nombre);
    fila.appendChild(contenido);
    contenedor.appendChild(fila);
}

actualizarContador();
