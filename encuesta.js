// ===== Encuesta de Kreativa =====
// Validación del formulario con JavaScript. No hay servidor: al enviar solo se muestra un resumen.

const formEncuesta = document.getElementById('formEncuesta');
const mensajeExito = document.getElementById('mensajeExito');

// Fecha mínima del pedido: hoy
const fechaPedido = document.getElementById('fechaPedido');
fechaPedido.min = new Date().toISOString().split('T')[0];

// Muestra el valor del presupuesto mientras se mueve la barra
const presupuesto = document.getElementById('presupuesto');
presupuesto.addEventListener('input', function () {
    document.getElementById('valorPresupuesto').textContent = '$' + presupuesto.value;
});

// Contador de caracteres de los comentarios
const comentarios = document.getElementById('comentarios');
comentarios.addEventListener('input', function () {
    document.getElementById('contadorComentarios').textContent = comentarios.value.length + ' / 300';
});

// Muestra u oculta el mensaje de error de un campo
function mostrarError(nombre, texto) {
    const error = document.getElementById('error-' + nombre);
    const campo = document.getElementById(nombre);
    error.textContent = texto;
    error.hidden = !texto;
    if (campo) {
        campo.classList.toggle('invalido', Boolean(texto));
    }
    return !texto; // true si el campo es válido
}

// Cada función devuelve true si el campo está bien
function validarEncuesta() {
    const f = formEncuesta.elements;
    let valido = true;

    valido = mostrarError('nombreCompleto', f.nombreCompleto.value.trim().length < 3 ? 'Escribe tu nombre completo.' : '') && valido;

    const correoOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.correoEncuesta.value.trim());
    valido = mostrarError('correoEncuesta', correoOk ? '' : 'Escribe un correo válido, por ejemplo nombre@correo.com.') && valido;

    const tel = f.telefonoEncuesta.value.trim();
    const telOk = tel === '' || /^[0-9 \-]{7,15}$/.test(tel);
    valido = mostrarError('telefonoEncuesta', telOk ? '' : 'Usa solo números, espacios o guiones (7 a 15 caracteres).') && valido;

    const fecha = f.fechaPedido.value;
    const fechaOk = fecha === '' || fecha >= fechaPedido.min;
    valido = mostrarError('fechaPedido', fechaOk ? '' : 'Elige una fecha de hoy en adelante.') && valido;

    valido = mostrarError('producto', f.producto.value === '' ? 'Elige un producto.' : '') && valido;

    const cantidad = Number(f.cantidad.value);
    const cantidadOk = Number.isInteger(cantidad) && cantidad >= 1 && cantidad <= 50;
    valido = mostrarError('cantidad', cantidadOk ? '' : 'Escribe un número entre 1 y 50.') && valido;

    valido = mostrarError('cliente', f.cliente.value === '' ? 'Elige una opción.' : '') && valido;
    valido = mostrarError('satisfaccion', f.satisfaccion.value === '' ? 'Elige una calificación del 1 al 5.' : '') && valido;
    valido = mostrarError('acepta', f.acepta.checked ? '' : 'Debes aceptar para enviar la encuesta.') && valido;

    return valido;
}

formEncuesta.addEventListener('submit', function (evento) {
    evento.preventDefault(); // evita que la página se recargue

    if (!validarEncuesta()) {
        // Lleva al primer error para que sea fácil corregirlo
        const primero = formEncuesta.querySelector('.campo-error:not([hidden])');
        primero.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
    }

    // Resumen con algunas respuestas
    const f = formEncuesta.elements;
    const extras = Array.from(formEncuesta.querySelectorAll('input[name="extras"]:checked')).map(function (c) { return c.value; });
    const lista = [
        'Nombre: ' + f.nombreCompleto.value.trim(),
        'Producto: ' + f.producto.options[f.producto.selectedIndex].text,
        'Cantidad: ' + f.cantidad.value,
        'Presupuesto: $' + f.presupuesto.value,
        'Detalles: ' + (extras.length ? extras.join(', ') : 'ninguno'),
        'Satisfacción: ' + f.satisfaccion.value + ' de 5'
    ];
    const resumen = document.getElementById('resumenEncuesta');
    resumen.innerHTML = '';
    lista.forEach(function (linea) {
        const li = document.createElement('li');
        li.textContent = linea;
        resumen.appendChild(li);
    });

    formEncuesta.hidden = true;
    mensajeExito.hidden = false;
    mensajeExito.scrollIntoView({ behavior: 'smooth' });
});

// Al borrar todo se limpian también los errores y los contadores
formEncuesta.addEventListener('reset', function () {
    formEncuesta.querySelectorAll('.campo-error').forEach(function (e) { e.hidden = true; });
    formEncuesta.querySelectorAll('.invalido').forEach(function (e) { e.classList.remove('invalido'); });
    document.getElementById('valorPresupuesto').textContent = '$30';
    document.getElementById('contadorComentarios').textContent = '0 / 300';
});
