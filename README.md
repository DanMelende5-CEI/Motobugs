## MotoBugs

[Motobugs](https://motobugs.vercel.app/) es un sitio web que simula ser un e-commerce funcional pero que en realidad tiene bugs o defectos deliberados como parte fundamental de su diseño. Su principal objetivo es entrenar a personas que estudian para ser testers de software y así mejorar sus habilidades de identificar defectos. También, la idea es que sea una página que permita la automatización de pruebas para que los qa manual puedan utilizarla para practicar la automatización. 


Actualmente, no existe ningun bug plantado ya que se ha trabajado en que la pagina este funcional y que no existan bugs inesperados

## Tecnologías

- **HTML5 semántico**
- **CSS3** sin frameworks:
  - variables CSS (`:root`), anidamiento nativo, Flexbox y Grid (incluido `subgrid`);
  - `clamp()` para la tipografía y `:has()` para estados sin JavaScript;
  - nomenclatura **BEM**.
- **JavaScript** vanilla con módulos ES, sin librerías. El carrito se guarda en `localStorage`.
- Recursos externos: Google Fonts (Barlow Condensed, Open Sans). Los iconos de Remix Icon están incluidos como sprite SVG (`<symbol>` + `<use>`) en cada página.

## Estructura del proyecto

```
MotoBugs/
|   index.html          -> Portada: bienvenida y explicación de MotoBugs.
|   store.html          -> Tienda: filtros, buscador y galería de motos.
|   product.html        -> Ficha de producto (?id=), financiación y relacionados.
|   cart.html           -> Carrito (paso 1): filas, cantidades, descuento y resumen.
|   empty-cart.html     -> Carrito vacío.
|   checkout.html       -> Checkout (paso 2): formulario y resumen del pedido.
|   README.md
|
+---css
|       index.css       -> Estilos de todo el sitio (variables, utilidades, componentes y páginas).
|
+---js
|       products.js     -> Array con las 16 motos y getProductById().
|       format.js       -> Formato de precio y kilometraje, y cálculo de la cuota mensual.
|       add-cart.js     -> Carrito en localStorage: añadir, cambiar cantidad, eliminar, vaciar y contador del header.
|       cards.js        -> createProductCard(): crea la tarjeta de producto y su botón "Add to cart".
|       quantity.js     -> setupQuantity(): botones − / + reutilizados en producto y carrito.
|       index.js        -> Común a todas las páginas: menú hamburguesa, popup de búsqueda, motos aleatorias y contador del carrito.
|       store-page.js   -> store.html: muestra las motos, filtros, orden y búsqueda (?search=).
|       product-page.js -> product.html: imagen, datos, ficha técnica, descripción, financiación y relacionados.
|       cart-page.js    -> cart.html: filas del carrito, resumen del pedido, descuento MOTOBUG y vaciar carrito.
|       checkout.js     -> checkout.html: resumen del pedido.
|
\---media
        motobug.svg / .jpg / .webp / .avif   -> Favicon e ilustración de la portada.
        motobugsfull.svg                     -> Logo del header.
        motobugsfull-light.svg               -> Logo del footer.
        marca-modelo-año.{avif,webp,jpg}     -> Fotos de las 16 motos en tres formatos.
```

Cada página carga `js/index.js` y, si lo necesita, su propio script (`store-page.js`, `product-page.js`, `cart-page.js` o `checkout.js`). Todos son módulos ES (`type="module"`) con `defer`.

## Páginas maquetadas

| Página | Archivo | Contenido |
|---|---|---|
| Portada | `index.html` | Hero con llamada a la tienda, cinta animada ("16 hidden bugs"), *About*, *How it works* (3 pasos), taxonomía de bugs (funcional, crash, rendimiento, visual) con niveles de severidad, cómo reportar un bug y CTA final. |
| Tienda | `store.html` | Hero, formulario de filtros (tipo, marca, precio máximo, orden, contador de resultados, limpiar filtros) y rejilla de tarjetas de producto. |
| Producto | `product.html` | Breadcrumb, imagen, datos principales (año, km, carné, precio y cuota), selector de cantidad, añadir al carrito y favoritos, ficha técnica, descripción, simulador de financiación y productos relacionados. |
| Carrito | `cart.html` | Paso 1 del proceso de compra: listado de motos (imagen, nombre, precio, cantidad, subtotal, eliminar), código de descuento, resumen del pedido y botones para seguir comprando, vaciar el carrito o ir al checkout. |
| Carrito vacío | `empty-cart.html` | Estado vacío del carrito con enlace de vuelta a la tienda. |
| Checkout | `checkout.html` | Paso 2: formulario de datos personales y dirección, método de pago (tarjeta, transferencia o pago en el concesionario), notas y resumen del pedido. |


## Componentes

### Base del sistema de diseño (`:root`)

- **Colores:** rojo de marca, negro, blanco, grises, éxito, error y sombra. Todos los textos cumplen el contraste mínimo de 4.5:1 (WCAG AA):
  - `--color-red` (`#e00000`): rojo para texto sobre fondos claros y fondo de los botones rojos.
  - `--color-red-bright` (`#ff0501`): rojo para texto sobre fondos oscuros (`.section--dark` y `.footer`).
  - `--color-light-grey` (`#f4f4f4`): fondo de `.section--grey`, lo bastante claro para que el rojo se lea.
- **Altura de línea:** el `body` usa `line-height: 1.5` fijo, para que el diseño no salte (CLS) cuando terminan de cargar las fuentes de Google.
- **Escala de espaciados:** de `xs` a `xxl`, más el ancho máximo del contenido (`--size-block`).
- **Tipografías:** de `h1` a `h5`, párrafo, *eyebrow* y enlace, con tamaño fluido (`clamp`).
- **Bordes** (negro, gris claro y discontinuo), proporciones *flex* reutilizables y altura de campo de formulario.

### Utilidades

| Clase | Uso |
|---|---|
| `.block` | Contenedor centrado con ancho máximo y padding lateral |
| `.section` + `--grey`, `--dark`, `--red` | Sección con padding vertical y color de fondo |
| `.heading-xl`, `-lg`, `-md`, `-sm`, `-xs` | Aplicar el estilo de un título a cualquier elemento |
| `.eyebrow` | Texto pequeño en mayúsculas sobre los títulos |
| `.red-text`, `.light-text` | Color rojo / gris |

### Componentes reutilizables

| Componente | Clases | Descripción |
|---|---|---|
| Botón | `.btn` + `--white`, `--red`, `--lg-dark`, `--lg-red`, `--lg-white`, `--add-cart` | Botón base con variantes de color y tamaño |
| Cabecera | `.header`, `__top`, `__bottom`, `__logo`, `__search`, `__nav` | Barra superior, logo, buscador y navegación |
| Pie | `.footer`, `__column--left/center/right` | Tres columnas: marca, enlaces y contacto |
| Formulario | `.form`, `__field`, `__label`, `__box` | Contenedor, campo (label + control), etiqueta y estilo de input/select |
| Selector de cantidad | `.qty`, `__btn--minus/plus`, `__input` | Botones − / + con input numérico |
| Tarjeta de producto | `.product__card`, `__media`, `__img`, `__fav`, `__title`, `__meta`, `__price` | Imagen 4:3, favorito superpuesto, altura igualada en la rejilla |
| Rejilla de productos | `.products__grid` | Grid `auto-fill` adaptable |
| Breadcrumb | `.breadcrumb` | Lista ordenada con separador `›` y `aria-current` |
| Ficha técnica | `.specs`, `__row`, `__value` | Lista de definiciones (`dl`) alineada con grid |
| Simulador de financiación | `.financing`, `__result`, `__value` | Formulario con resultados en `<output>` |
| Resumen del pedido | `.order-summary`, `__row`, `__row--total`, `__value` | Reutilizado en el carrito y en el checkout |
| Layout de página | `.page`, `__head`, `__layout`, `__buttons` | Estructura común de carrito, carrito vacío y checkout |

### Componentes por página

- **Portada:** `hero`, `slider` (cinta animada con `@keyframes`), `about`, `process`, `taxonomy`, `severity` (tarjetas con barra de severidad `--low/--medium/--high/--critical`), `reporting` y `cta`.
- **Tienda:** `store__hero`, `store__head`, `store__count`.
- **Carrito:** `cart__grid` y `cart__row` (filas con `subgrid` para alinear las columnas), `cart__img`, `cart__subtotal`.
- **Carrito vacío:** `empty-cart__content`.
- **Checkout:** `checkout__grid` (formulario a dos columnas con campos a ancho completo) y `checkout__payment` (métodos de pago como *chips*; el seleccionado se marca con `:has(input:checked)`, sin JavaScript).

## Cambios respecto al diseño

- **Tabla del carrito → CSS Grid:** el diseño plantea el carrito como una tabla. Se maquetó con `cart__grid` + `cart__row` usando `subgrid`. Así cada fila es un elemento propio (más fácil de crear y eliminar con JavaScript), tiene borde inferior y las columnas siguen alineadas entre filas.
- **Checkout sin barra de pasos:** no se incluyó el indicador *1 Your data / 2 Review / 3 Confirmation*. El paso se indica con el *eyebrow* "step 2".
- **Campo "Country" añadido** al formulario del checkout.
- **Código de descuento:** el placeholder es "Try MOTOBUG" en lugar de "Try MOTO10".
- **Refactor de nombres a BEM** en todo el proyecto: modificadores con `--`, un solo nivel de elemento y bloques reutilizables (`page`, `form`, `order-summary`).





## JavaScript

El código está dividido en módulos ES: unos son compartidos (`products.js`, `format.js`, `add-cart.js`, `cards.js` y `quantity.js`) y el resto son específicos de cada página. Cada archivo está descrito en la sección *Estructura del proyecto*.

- El carrito se guarda en `localStorage` con la clave `motobugs-cart`, como una lista de `{ id, qty }`.
- La ficha de producto lee el `id` de la URL (`product.html?id=1`) y la tienda lee la búsqueda (`store.html?search=yamaha`) con `URLSearchParams`.
- El HTML dinámico se crea con `createElement` y plantillas, y los elementos se seleccionan con `getElementById`.

##  Sobre el uso de la IA


Se ha utilizado Claude Code en sus modelos Opus 5.5  principalmente para refactorizar nombre de variables, clases y nombre de las imágenes y refactors para la optimizacion de performance. También para la creación y solución del responsive del Cart y el checkout. Tambien se utilizo para mejorar la accesibilidad. 


En cuanto al JS se consultó principalmente en el single-product para manejar la interacción entre las páginas de Store y Cart.


El uso principal de la ia fue como herramienta de aprendizaje. Que explicara como hacer y yo tratar de replicarlo a mi manera, en especial en interacciones muy complejas como el la funcionalidad completa del carrito. 


## Autor

**Daniel Meléndez**: [GitHub](https://github.com/DanMelend5),   [GitHub-CEI](https://github.com/DanMelend5-CEI), [LinkedIn](https://www.linkedin.com/in/daniel-melendez-breto-testing/)
