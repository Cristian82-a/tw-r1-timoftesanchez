# TW-R1 · Ficha de producto con React y Tailwind CSS

Página de un producto tecnológico (los auriculares ficticios **TitaniumSound X1**) al estilo de una tienda online, creada con **React** (Vite) y **Tailwind CSS 4**, usando solo clases de utilidad y sin archivos CSS propios.

Ejercicio TW-R1 de la Tarea 1 (Nivel fácil) del módulo Diseño de Interfaces Web · IES L'Estació.

## Tecnologías

- React + Vite
- Tailwind CSS 4 con el plugin `@tailwindcss/vite`
- Git y GitHub

## Instalación y ejecución

Necesitas tener instalado Node.js (versión LTS).

```bash
git clone https://github.com/Cristian82-a/tw-r1-timoftesanchez.git
cd tw-r1-timoftesanchez
npm install
npm run dev
```

Después abre en el navegador la dirección que aparece en la terminal (normalmente `http://localhost:5173`).

## Estructura de componentes

```
src/
├── components/
│   ├── Header.jsx       → Logo y menú; en móvil, menú hamburguesa con useState
│   ├── Gallery.jsx      → Imagen principal y miniaturas; la imagen elegida se guarda con useState
│   ├── ProductInfo.jsx  → Nombre, precio, estrellas, descripción y selector de color con useState
│   ├── Specs.jsx        → Tabla de especificaciones técnicas generada desde un array
│   └── Reviews.jsx      → Tres opiniones de clientes en tarjetas
├── App.jsx              → Componente principal: une las secciones y el pie de página
├── main.jsx             → Punto de entrada de la aplicación
└── index.css            → Solo contiene @import "tailwindcss";
```

**Estado (useState):** se usa en `Header` (menú abierto o cerrado), en `Gallery` (imagen seleccionada) y en `ProductInfo` (color elegido).

**Responsive:** diseño mobile-first con los prefijos `sm:`, `md:` y `lg:`, usando `flex` y `grid`. En móvil todo va en una columna; desde tablet la galería y la información se colocan en dos columnas y las opiniones en tres.

**Interacción:** todos los elementos interactivos tienen estados `hover:` y `focus:`.

## Uso de inteligencia artificial y recursos externos

- El código se ha desarrollado con ayuda de un asistente de IA (Claude, de Anthropic), que ha guiado los pasos y propuesto la estructura y el código de los componentes. Lo he revisado, adaptado y comprendo su funcionamiento.
- El producto, los datos y las opiniones son ficticios, creados para el ejercicio.
- Las imágenes son marcadores de posición de [placehold.co](https://placehold.co).
- Documentación consultada: [Tailwind CSS](https://tailwindcss.com/docs) y [React](https://react.dev).

## Autor

Timofte Sánchez · [critimsan@alu.edu.gva.es](mailto:critimsan@alu.edu.gva.es)