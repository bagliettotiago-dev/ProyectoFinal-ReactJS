# Gasoleros de Lujo — React

Aplicación de viajes desarrollada con React, Vite y React Router. Esta versión conserva el catálogo, los datos de ejemplo, las imágenes y el diseño que ya tenía el proyecto, y suma los requerimientos de la entrega final.

## Requisitos
- Node.js LTS y npm.
- Visual Studio Code.
- Cuenta de Firebase (Authentication y Cloud Firestore) para habilitar el inicio de sesión y el CRUD remoto.

## Instalación y ejecución
1. Descomprimí el proyecto y abrí la carpeta `Gasoleros-de-lujo-entrega` en Visual Studio Code.
2. Abrí **Terminal → Nueva terminal**.
3. Instalá las dependencias:
   ```bash
   npm install
   ```
4. Creá un archivo `.env` en la raíz del proyecto, copiando el contenido de `.env.example`.
5. Completá las variables con las credenciales de tu aplicación web de Firebase.
6. Iniciá el servidor:
   ```bash
   npm run dev
   ```
7. Abrí la dirección local que muestra Vite (normalmente `http://localhost:5173`).

## Configuración de Firebase
1. En Firebase Console, creá un proyecto y registrá una aplicación web.
2. En **Authentication → Sign-in method**, habilitá **Correo electrónico/contraseña**.
3. En **Firestore Database**, creá una base de datos.
4. Copiá la configuración de la aplicación web al archivo `.env`:
   - `VITE_FIREBASE_API_KEY`
   - `VITE_FIREBASE_AUTH_DOMAIN`
   - `VITE_FIREBASE_PROJECT_ID`
   - `VITE_FIREBASE_STORAGE_BUCKET`
   - `VITE_FIREBASE_MESSAGING_SENDER_ID`
   - `VITE_FIREBASE_APP_ID`
5. Copiá las reglas del archivo `firestore.rules` en la sección **Firestore → Rules** y publicalas.
6. Reiniciá el servidor después de modificar `.env`.

**Importante:** no compartas el archivo `.env` ni subas credenciales privadas al repositorio. Agregá `.env` a `.gitignore` antes de publicar el proyecto.

Al iniciar por primera vez con Firebase configurado, la aplicación copia automáticamente a la colección `productos` los seis productos originales de `public/productos.json` si la colección está vacía. De esa manera se conservan los datos originales y se habilita su administración desde Firestore.

## Funcionalidades implementadas

### Requerimiento 1 — Carrito y autenticación
- `CartContext` administra el estado global del carrito con Context API.
- Permite agregar, quitar, modificar cantidades y vaciar el carrito.
- El carrito persiste en `localStorage`.
- `AuthContext` administra la sesión mediante Firebase Authentication.
- Formularios de registro e inicio de sesión con correo y contraseña.
- Rutas `/admin` y `/perfil` protegidas para usuarios autenticados.

### Requerimiento 2 — CRUD con Firebase
- Alta, lectura, edición y eliminación de productos en Cloud Firestore.
- Formulario controlado con validación de nombre, destino, categoría y precio mayor que cero.
- Confirmación antes de eliminar.
- Indicadores de carga y mensajes de error/éxito.
- Si Firebase no está configurado, el catálogo público continúa leyendo el JSON original. El panel muestra los productos en modo de consulta y explica que se requiere Firebase para modificarlos.

### Requerimiento 3 — Diseño, SEO y accesibilidad
- Grilla adaptable con React-Bootstrap.
- Componentes de acción modulares con styled-components.
- Íconos de React Icons.
- Títulos y descripciones por página mediante react-helmet-async.
- Etiquetas accesibles, estados de foco visibles y diseño responsive.

### Requerimiento 4 — Búsqueda y paginación
- Búsqueda en tiempo real por título, destino, descripción y categoría.
- Filtro por tipo de producto.
- Paginación de seis productos por página cuando el resultado supera ese límite.

### Requerimiento 5 — Preparación para despliegue
- Configuración de Vite para generar la versión de producción.
- Archivo `vercel.json` y regla `public/_redirects` para rutas de SPA.
- README con instalación, ejecución y configuración.
- Verificación de compilación con `npm run build`.

## Comandos útiles
```bash
npm run dev      # Entorno de desarrollo
npm run build    # Compilación de producción
npm run preview  # Vista previa de la compilación
```

La carpeta generada para publicar es `dist/`.

## Datos de demostración
Los destinos, precios, imágenes y descripciones originales se mantienen. Los precios son ilustrativos y la aplicación no procesa pagos ni reservas reales.

## Nota de seguridad
Las reglas de ejemplo permiten modificar la colección a cualquier usuario autenticado. Para un despliegue real, conviene agregar roles y restringir las operaciones de administración a cuentas administradoras.
