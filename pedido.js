// ===== Página del carrito (Paso 1) =====
// Usa las funciones de carrito.js

const listaArticulos = document.getElementById('listaArticulos');
const carritoVacio = document.getElementById('carritoVacio');
const carritoContenido = document.getElementById('carritoContenido');

function cambiarCantidad(posicion, cambio) {
    const carrito = leerCarrito();
    const nueva = carrito[posicion].cantidad + cambio;

    if (nueva < 1 || nueva > 20) {
        return;
    }

    carrito[posicion].cantidad = nueva;
    guardarCarrito(carrito);
    dibujarCarrito();
}

function quitarArticulo(posicion) {
    const carrito = leerCarrito();
    carrito.splice(posicion, 1); // splice borra 1 elemento en esa posición
    guardarCarrito(carrito);
    dibujarCarrito();
}

function crearFilaCarrito(item, posicion) {
    const fila = document.createElement('div');
    fila.className = 'articulo';

    fila.appendChild(crearMiniatura(item));

    // Nombre, detalles y botón "Quitar"
    const info = document.createElement('div');
    info.className = 'articulo-info';

    const titulo = document.createElement('h3');
    titulo.textContent = item.nombre;
    info.appendChild(titulo);

    const detalles = detallesDelItem(item);
    const lista = document.createElement('ul');
    lista.className = 'articulo-detalles';
    if (detalles.length === 0) {
        detalles.push(formatear(item.precio) + ' c/u');
    }
    detalles.forEach(function (texto) {
        const li = document.createElement('li');
        li.textContent = texto;
        lista.appendChild(li);
    });
    info.appendChild(lista);

    const botonQuitar = document.createElement('button');
    botonQuitar.type = 'button';
    botonQuitar.className = 'quitar';
    botonQuitar.textContent = 'Quitar';
    botonQuitar.addEventListener('click', function () {
        quitarArticulo(posicion);
    });
    info.appendChild(botonQuitar);

    fila.appendChild(info);

    // Cantidad con − y +
    const cantidad = document.createElement('div');
    cantidad.className = 'cantidad';

    const botonMenos = document.createElement('button');
    botonMenos.type = 'button';
    botonMenos.textContent = '−';
    botonMenos.setAttribute('aria-label', 'Disminuir cantidad');
    botonMenos.addEventListener('click', function () {
        cambiarCantidad(posicion, -1);
    });

    const numero = document.createElement('span');
    numero.textContent = item.cantidad;

    const botonMas = document.createElement('button');
    botonMas.type = 'button';
    botonMas.textContent = '+';
    botonMas.setAttribute('aria-label', 'Aumentar cantidad');
    botonMas.addEventListener('click', function () {
        cambiarCantidad(posicion, 1);
    });

    cantidad.appendChild(botonMenos);
    cantidad.appendChild(numero);
    cantidad.appendChild(botonMas);
    fila.appendChild(cantidad);

    // Precio de la fila
    const precio = document.createElement('p');
    precio.className = 'articulo-precio';
    precio.textContent = formatear(item.precio * item.cantidad);
    fila.appendChild(precio);

    return fila;
}

function dibujarCarrito() {
    const carrito = leerCarrito();

    // Carrito vacío: mostramos el aviso y escondemos lo demás
    if (carrito.length === 0) {
        carritoContenido.hidden = true;
        carritoVacio.hidden = false;
        return;
    }

    carritoContenido.hidden = false;
    carritoVacio.hidden = true;

    listaArticulos.textContent = ''; // vaciar la lista antes de volver a dibujarla
    carrito.forEach(function (item, posicion) {
        listaArticulos.appendChild(crearFilaCarrito(item, posicion));
    });

    pintarTotales(carrito);
}

dibujarCarrito();
