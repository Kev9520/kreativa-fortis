// ===== Paso 4: Confirmación =====

function leerPedidoFinal() {
    try {
        const guardado = localStorage.getItem(CLAVE_PEDIDO);
        if (guardado) {
            return JSON.parse(guardado);
        }
    } catch (error) {
        // sin pedido guardado
    }
    return null;
}

const pedidoFinal = leerPedidoFinal();
const confirmacionContenido = document.getElementById('confirmacionContenido');
const sinPedido = document.getElementById('sinPedido');

if (pedidoFinal === null) {
    // Si alguien abre esta página sin haber comprado, mostramos un aviso
    confirmacionContenido.hidden = true;
    sinPedido.hidden = false;
} else {
    const datos = pedidoFinal.datos;

    document.getElementById('mensajeGracias').textContent =
        datos.nombre + ', tu pedido quedó registrado y la confirmación se enviaría a ' + datos.correo + '.';
    document.getElementById('numeroPedido').textContent = 'Pedido ' + pedidoFinal.numero;

    // Artículos y totales (se leen del pedido guardado, porque el carrito ya se vació)
    pintarLineasResumen(document.getElementById('resumenItems'), pedidoFinal.items);
    document.getElementById('subtotal').textContent = formatear(pedidoFinal.subtotal);
    document.getElementById('envio').textContent = formatear(pedidoFinal.envio);
    document.getElementById('total').textContent = formatear(pedidoFinal.total);

    // Envío y pago
    const contenedor = document.getElementById('datosFinales');
    const fecha = new Date(pedidoFinal.fecha).toLocaleDateString('es', { day: 'numeric', month: 'long', year: 'numeric' });
    agregarDato(contenedor, 'Fecha', fecha);
    agregarDato(contenedor, 'Enviar a', datos.nombre + ' ' + datos.apellido);
    agregarDato(contenedor, 'Dirección', textoDireccion(datos));
    agregarDato(contenedor, 'Contacto', datos.correo + ' · ' + datos.telefono);
    if (datos.notas) {
        agregarDato(contenedor, 'Notas', datos.notas);
    }
    agregarDato(contenedor, 'Pago', pedidoFinal.pago);
}
