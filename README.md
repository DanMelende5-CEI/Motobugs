## MotoBugs

[Motobugs](https://motobugs.vercel.app/) es un sitio web que simula ser un e-commerce funcional pero que en realidad tiene bugs o defectos deliberados como parte fundamental de su diseño. Su principal objetivo es entrenar a personas que estudian para ser testers de software y así mejorar sus habilidades de identificar defectos. También, la idea es que sea una página que permita la automatización de pruebas para que los qa manual puedan utilizarla para practicar la automatización. 


Sobre la estructura del proyecto: 

## Tecnologías

- **HTML5 semántico**
- **CSS3** sin frameworks:
  - variables CSS (`:root`), anidamiento nativo, Flexbox y Grid (incluido `subgrid`);
  - `clamp()` para la tipografía y `:has()` para estados sin JavaScript;
  - nomenclatura **BEM**.
- **JavaScript** vanilla (en desarrollo), sin librerías.
- Recursos externos: Google Fonts (Barlow Condensed, Open Sans) y Remix Icon (iconos).

## Estructura del proyecto

```
MotoBugs/
├── index.html         Portada (landing)
├── store.html         Tienda / catálogo
├── product.html       Ficha de producto
├── cart.html          Carrito
├── empty-cart.html    Carrito vacío
├── checkout.html      Checkout (datos y pago)
├── css/
│   └── index.css      Hoja de estilos única
├── js/                Scripts (en desarrollo)
└── media/             Imágenes (.avif / .webp / .jpg) y logos .svg
```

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

- **Colores:** rojo de marca, negro, blanco, grises, éxito, error y sombra.
- **Escala de espaciados:** de `xs` a `xxl`, más el ancho máximo del contenido (`--size-block`).
- **Tipografías:** de `h1` a `h5`, párrafo, *eyebrow* y enlace, con tamaño fluido (`clamp`).
- **Bordes** (negro, gris claro y discontinuo), proporciones *flex* reutilizables y altura de campo de formulario.

### Utilidades

| Clase | Uso |
|---|---|
| `.block` | Contenedor centrado con ancho máximo y padding lateral |
| `.section` + `--grey`, `--dark`, `--red` | Sección con padding vertical y color de fondo |
| `.heading-h1` … `.heading-h5` | Aplicar el estilo de un título a cualquier elemento |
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



## Autor

**Daniel Meléndez**: [GitHub](https://github.com/DanMelend5),   [GitHub-CEI](https://github.com/DanMelend5-CEI), [LinkedIn](https://www.linkedin.com/in/daniel-melendez-breto-testing/)
