// ===== Paso 2: Datos de contacto y envío =====

const carritoDatos = leerCarrito();

// Sin artículos no hay nada que comprar: volvemos al carrito
if (carritoDatos.length === 0) {
    window.location.replace('finaliza-pedido.html');
}

const formularioDatos = document.getElementById('formDatos');

// Resumen de la derecha
pintarLineasResumen(document.getElementById('resumenItems'), carritoDatos);
pintarTotales(carritoDatos);

// Si el cliente ya había llenado sus datos y regresó, se los devolvemos al formulario
const datosGuardados = leerDatos();
if (datosGuardados) {
    Object.keys(datosGuardados).forEach(function (campo) {
        if (formularioDatos.elements[campo]) {
            formularioDatos.elements[campo].value = datosGuardados[campo];
        }
    });
}

// Este evento solo se dispara si el navegador ya comprobó los campos required, email y pattern
formularioDatos.addEventListener('submit', function (evento) {
    evento.preventDefault(); // evita que la página se recargue

    // FormData lee todos los campos (por su atributo name) y fromEntries los convierte en un objeto
    const datos = Object.fromEntries(new FormData(formularioDatos));

    try {
        localStorage.setItem(CLAVE_DATOS, JSON.stringify(datos));
        window.location.href = 'pago.html';
    } catch (error) {
        alert('No se pudieron guardar los datos en este navegador.');
    }
});
