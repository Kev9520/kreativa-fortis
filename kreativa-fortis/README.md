# Kreativa — Tienda en línea de agendas y libretas personalizadas

Proyecto final de **COMP 2051** · Universidad Interamericana de Puerto Rico, Recinto de Fajardo
Departamento de Ciencias y Tecnología

**Autor:** Kevin Velez Borges · [kevin9520@interfajardo.edu](mailto:kevin9520@interfajardo.edu)

---

## Tabla de contenido

1. [Propósito del sitio](#propósito-del-sitio)
2. [Características](#características)
3. [Tecnologías utilizadas](#tecnologías-utilizadas)
4. [Estructura del proyecto](#estructura-del-proyecto)
5. [Páginas del sitio](#páginas-del-sitio)
6. [Instalación y ejecución](#instalación-y-ejecución)
7. [Cómo funciona](#cómo-funciona)
8. [Validación y calidad](#validación-y-calidad)
9. [Créditos y derechos](#créditos-y-derechos)
10. [Notas importantes](#notas-importantes)

---

## Propósito del sitio

Kreativa es un negocio de papelería personalizada: agendas, libretas y *planners* hechos a la medida de cada cliente. Este sitio web fue creado para presentar el negocio de Keila, la creadora de Kreativa, mostrar sus productos y permitir que los clientes **simulen el proceso completo de compra**, desde elegir un producto o diseñar su propia libreta hasta confirmar el pedido.

El proyecto cumple con la rúbrica de evaluación del curso e incluye contenido original, interactividad con JavaScript, diseño responsivo y código validado con las herramientas del W3C.

## Características

- Catálogo de productos con página de detalle para cada uno.
- **Personalizador de libretas** con vista previa en vivo (portada, nombre y precio).
- **Carrito de compras** con cambio de cantidades y totales en tiempo real.
- Proceso de compra simulado en 4 pasos: carrito → datos → pago → confirmación.
- **Encuesta** independiente con 14 preguntas de distintos tipos y validación en JavaScript.
- Diseño **responsivo**: se adapta a computadora, tableta y celular.
- Estructura semántica y SEO básico (`title`, `meta description`, `lang="es"`).
- Imágenes con `alt`, `title`, `width` y créditos con `<figure>` y `<figcaption>`.

## Tecnologías utilizadas

| Tecnología | Uso |
|---|---|
| **HTML5** | Estructura semántica de las páginas (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`) |
| **CSS3** | Diseño, colores, tipografía y *media queries* para el diseño responsivo (archivo `psf.css`) |
| **JavaScript (ES6)** | Carrito, personalizador, validación de formularios y encuesta |
| **localStorage** | Guarda el carrito y los datos del pedido en el navegador |
| **Google Fonts** | Tipografía [Poppins](https://fonts.google.com/specimen/Poppins) |

No se utilizan *frameworks* ni librerías externas: todo el código es propio.

## Estructura del proyecto

```
kreativa-sitio/
├── index.html              Página de inicio
├── products.html           Catálogo de productos
├── producto.html           Detalle de un producto
├── personaliza.html        Personalizador de libretas
├── about.html              Sobre nosotros
├── encuesta.html           Encuesta con formulario completo
├── finaliza-pedido.html    Paso 1: carrito
├── datos.html              Paso 2: datos de contacto y envío
├── pago.html               Paso 3: pago (simulado)
├── confirmacion.html       Paso 4: pedido confirmado
├── psf.css                 Hoja de estilos única del sitio
├── carrito.js              Funciones compartidas del carrito
├── producto.js             Lógica de la página de producto
├── personaliza.js          Lógica del personalizador
├── pedido.js               Lógica de la página del carrito
├── datos.js                Validación y guardado de datos de envío
├── pago.js                 Validación del pago simulado
├── confirmacion.js         Resumen del pedido confirmado
├── encuesta.js             Validación de la encuesta
├── images/                 Fotografías y logo de Kreativa
└── README.md               Este archivo
```

## Páginas del sitio

| Página | Descripción |
|---|---|
| **Inicio** | Presentación de Kreativa, productos destacados y acceso al personalizador |
| **Productos** | Seis productos con foto y precio |
| **Producto** | Descripción, características y botones para agregar al carrito o comprar |
| **Personaliza** | Elige portada, escribe un nombre y mira cómo queda la libreta |
| **Sobre nosotros** | Historia de la creadora y de la marca |
| **Encuesta** | Formulario con listas, opciones, casillas, fecha, color, barra deslizante y más |
| **Carrito → Datos → Pago → Confirmación** | Flujo de compra simulado |

## Instalación y ejecución

El sitio es **estático**: no necesita instalar nada ni usar un servidor.

### Opción 1: abrirlo directamente

1. Descarga o clona este repositorio.
2. Abre la carpeta del proyecto.
3. Haz doble clic en `index.html` para verlo en tu navegador.

### Opción 2: con un servidor local (recomendado)

```bash
# Clonar el repositorio
git clone https://github.com/USUARIO/kreativa-sitio.git
cd kreativa-sitio

# Iniciar un servidor local (requiere Python 3)
python -m http.server 8000
```

Luego abre <http://localhost:8000> en el navegador.

También puedes usar la extensión **Live Server** de Visual Studio Code.

> **Requisito:** una conexión a internet solo para cargar la tipografía de Google Fonts. Sin conexión, el sitio funciona con la tipografía por defecto del navegador.

## Cómo funciona

- **Carrito:** los artículos se guardan en una lista dentro de `localStorage` (clave `kreativaCarrito`), por lo que se conservan al cambiar de página. Las funciones comunes están en `carrito.js` y se usan desde todas las páginas.
- **Personalizador:** `personaliza.js` actualiza la vista previa al elegir una portada y escribir el nombre, y agrega la libreta personalizada al carrito.
- **Proceso de compra:** cada paso valida sus datos antes de continuar. El pedido final se guarda en `localStorage` para mostrar la confirmación.
- **Encuesta:** `encuesta.js` valida los campos obligatorios, muestra mensajes de error junto a cada campo y presenta un resumen al enviar. No hay servidor, por lo que las respuestas no se almacenan.

## Validación y calidad

- **HTML:** validado con el [Validador de marcado del W3C](https://validator.w3.org/).
- **CSS:** validado con el [Servicio de validación CSS del W3C](https://jigsaw.w3.org/css-validator/).
- Código comentado en HTML, CSS y JavaScript.
- Probado en distintos anchos de pantalla (computadora, tableta y celular).

## Créditos y derechos

- **Textos:** contenido original de Kreativa. Página desarrollada por Kevin Velez Borges.
- **Imágenes y logo:** fotografías y diseños propios de Kreativa (Keila), © 2026. Los nombres y logos que aparecen en algunas portadas pertenecen a sus respectivos dueños.
- **Tipografía:** Poppins, de [Google Fonts](https://fonts.google.com/specimen/Poppins).

© 2026 Kevin Velez Borges. Todos los derechos reservados.

## Notas importantes

- Este sitio es un **proyecto académico**. La compra es una **simulación**: no se realiza ningún cobro ni se guarda el número de tarjeta.
- Para probar el pago, usa la tarjeta `4242 4242 4242 4242`, una fecha futura y cualquier código de 3 números.
- Los datos del carrito y del pedido se guardan solo en el navegador de quien usa el sitio.
