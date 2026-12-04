// ===== Paso 3: Pago =====
// OJO: esto es una SIMULACIÓN. En una tienda real, los datos de la tarjeta nunca pasan por tu propio
// código: se usa un servicio de pagos (como Stripe o PayPal). Aquí solo guardamos los últimos 4 dígitos.

const carritoPago = leerCarrito();
const datosCliente = leerDatos();

if (carritoPago.length === 0) {
    window.location.replace('finaliza-pedido.html');
} else if (datosCliente === null) {
    window.location.replace('datos.html');
}

// ===== Elementos de la página =====
const formularioPago = document.getElementById('formPago');
const inputNombreTarjeta = document.getElementById('nombreTarjeta');
const inputNumero = document.getElementById('numeroTarjeta');
const inputVencimiento = document.getElementById('vencimiento');
const inputCvv = document.getElementById('cvv');
const botonPagar = document.getElementById('botonPagar');

// ===== Resumen y datos de envío =====
pintarLineasResumen(document.getElementById('resumenItems'), carritoPago);
pintarTotales(carritoPago);
botonPagar.textContent = 'Pagar ' + formatear(calcularTotal(carritoPago));

if (datosCliente) {
    const contenedorEnvio = document.getElementById('datosEnvio');
    agregarDato(contenedorEnvio, 'Nombre', datosCliente.nombre + ' ' + datosCliente.apellido);
    agregarDato(contenedorEnvio, 'Dirección', textoDireccion(datosCliente));
    agregarDato(contenedorEnvio, 'Contacto', datosCliente.correo + ' · ' + datosCliente.telefono);
}

// ===== Dar formato mientras se escribe =====
inputNumero.addEventListener('input', function () {
    // Dejamos solo números (máximo 19) y los separamos en grupos de 4
    const digitos = inputNumero.value.replace(/\D/g, '').slice(0, 19);
    inputNumero.value = digitos.replace(/(.{4})/g, '$1 ').trim();
});

inputVencimiento.addEventListener('input', function () {
    let digitos = inputVencimiento.value.replace(/\D/g, '').slice(0, 4);
    if (digitos.length >= 3) {
        digitos = digitos.slice(0, 2) + '/' + digitos.slice(2);
    }
    inputVencimiento.value = digitos;
});

inputCvv.addEventListener('input', function () {
    inputCvv.value = inputCvv.value.replace(/\D/g, '').slice(0, 4);
});

// ===== Validación =====
// Muestra (o esconde) el mensaje de error de un campo. Devuelve true si el campo está bien.
function mostrarError(campo, mensaje) {
    const error = document.getElementById('error-' + campo.id);
    if (mensaje) {
        error.textContent = mensaje;
        error.hidden = false;
        campo.classList.add('invalido');
    } else {
        error.hidden = true;
        campo.classList.remove('invalido');
    }
    return mensaje === '';
}

// Algoritmo de Luhn: es la comprobación que usan todas las tarjetas para detectar errores al escribir
function pasaLuhn(numero) {
    let suma = 0;
    let duplicar = false;
    for (let i = numero.length - 1; i >= 0; i--) {
        let digito = Number(numero[i]);
        if (duplicar) {
            digito = digito * 2;
            if (digito > 9) {
                digito = digito - 9;
            }
        }
        suma = suma + digito;
        duplicar = !duplicar;
    }
    return suma % 10 === 0;
}

function validarNombreTarjeta() {
    const texto = inputNombreTarjeta.value.trim();
    return mostrarError(inputNombreTarjeta, texto.length < 3 ? 'Escribe el nombre que aparece en la tarjeta.' : '');
}

function validarNumero() {
    const digitos = inputNumero.value.replace(/\D/g, '');
    let mensaje = '';
    if (digitos.length < 13 || digitos.length > 19) {
        mensaje = 'El número de tarjeta debe tener entre 13 y 19 dígitos.';
    } else if (!pasaLuhn(digitos)) {
        mensaje = 'El número de tarjeta no es válido. Para probar usa 4242 4242 4242 4242.';
    }
    return mostrarError(inputNumero, mensaje);
}

function validarVencimiento() {
    const valor = inputVencimiento.value;
    let mensaje = '';

    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(valor)) {
        mensaje = 'Usa el formato MM/AA, por ejemplo 08/29.';
    } else {
        const mes = Number(valor.slice(0, 2));
        const anio = 2000 + Number(valor.slice(3));
        const hoy = new Date();
        const vencida = anio < hoy.getFullYear() || (anio === hoy.getFullYear() && mes < hoy.getMonth() + 1);
        if (vencida) {
            mensaje = 'La tarjeta está vencida.';
        }
    }
    return mostrarError(inputVencimiento, mensaje);
}

function validarCvv() {
    const mensaje = /^\d{3,4}$/.test(inputCvv.value) ? '' : 'El código tiene 3 o 4 números.';
    return mostrarError(inputCvv, mensaje);
}

// Validar cada campo al salir de él
inputNombreTarjeta.addEventListener('blur', validarNombreTarjeta);
inputNumero.addEventListener('blur', validarNumero);
inputVencimiento.addEventListener('blur', validarVencimiento);
inputCvv.addEventListener('blur', validarCvv);

// ===== Marca de la tarjeta (solo para mostrarla en la confirmación) =====
function marcaDeTarjeta(digitos) {
    if (digitos.startsWith('4')) {
        return 'Visa';
    }
    if (digitos.startsWith('5')) {
        return 'Mastercard';
    }
    return 'Tarjeta';
}

// ===== Pagar =====
function finalizarCompra() {
    const digitos = inputNumero.value.replace(/\D/g, '');

    const pedido = {
        numero: 'KRE-' + Math.floor(100000 + Math.random() * 900000),
        fecha: new Date().toISOString(),
        items: carritoPago,
        subtotal: calcularSubtotal(carritoPago),
        envio: calcularEnvio(carritoPago),
        total: calcularTotal(carritoPago),
        datos: datosCliente,
        pago: marcaDeTarjeta(digitos) + ' terminada en ' + digitos.slice(-4) // nunca guardamos el número completo
    };

    try {
        localStorage.setItem(CLAVE_PEDIDO, JSON.stringify(pedido));
        vaciarCarrito();
        window.location.href = 'confirmacion.html';
    } catch (error) {
        alert('No se pudo registrar el pedido en este navegador.');
        botonPagar.disabled = false;
        botonPagar.textContent = 'Pagar ' + formatear(pedido.total);
    }
}

formularioPago.addEventListener('submit', function (evento) {
    evento.preventDefault();

    // Se revisan todos los campos (sin parar en el primer error) para mostrar todos los mensajes a la vez
    const resultados = [validarNombreTarjeta(), validarNumero(), validarVencimiento(), validarCvv()];
    if (resultados.indexOf(false) !== -1) {
        return;
    }

    // Simulamos que el banco tarda un poquito en responder
    botonPagar.disabled = true;
    botonPagar.textContent = 'Procesando pago...';
    setTimeout(finalizarCompra, 1500);
});
