# Tenderete de ideas

🔗 **App publicada:** [https://manuelpl19.github.io/tenderete-ideas/](https://manuelpl19.github.io/tenderete-ideas/)

> Aplicación personal, simple y eficaz a propósito: sin servidor ni cuentas, los datos se guardan en local en mi ordenador y la uso para apuntar ideas.

Aplicación web para apuntar ideas colgándolas de cordones, como la ropa tendida al sol.
Fondo negro, tarjetas de colores sujetas con pinzas de madera y balanceo suave.

## Stack
- **React 19** + **Vite** (frontend, sin servidor)
- **Tailwind CSS 4** para los estilos
- Datos guardados localmente en el navegador (`localStorage`)

## Funciones
- Añadir, editar, destacar, archivar y borrar ideas.
- Categorías con contador, colores por idea, buscador y ordenación.
- Exportar e importar copia de seguridad en JSON.
- Atajos: `⌘K` nueva idea, `/` buscar.

## Desarrollo
```bash
npm install
npm run dev
```

## Publicación (GitHub Pages)
GitHub Pages sirve la raíz del repositorio, así que el build se deja en la raíz:
```bash
./scripts/build-pages.sh
```
El código fuente vive en `src/`; `index.html` y `assets/` de la raíz son el resultado compilado.

## Instalación en Mac
Abre la página publicada en Safari → Archivo → Añadir al Dock.
