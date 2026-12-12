# MercadoLibre

Proyecto académico que recrea una experiencia de comercio electrónico inspirada en Mercado Libre. Incluye una API compartida por dos clientes: una aplicación web y una aplicación móvil. Permite explorar y buscar productos, navegar categorías, registrarse e iniciar sesión, publicar productos, gestionar un carrito y realizar compras. También incluye preguntas y respuestas sobre productos.

## Tecnologías

- **API:** Kotlin, Maven y Javalin. Usa JWT para autenticación y Jackson para procesar JSON.
- **Web:** React, Vite, React Router, Axios, Bootstrap y Sass.
- **Móvil:** React Native, Expo SDK 51, Expo Router, TypeScript y Axios.

## Cómo ejecutar el proyecto

La API debe estar activa antes de iniciar la web o la aplicación móvil. Escucha en el puerto `7070`.

### API

Abre `Api` como un proyecto Maven y ejecuta la función `main` de `Api/src/main/kotlin/org/tp1/MercadoLibreApi.kt`. Para ejecutar las pruebas, desde esa carpeta usa:

```bash
mvn test
```

### Web

En una terminal, instala las dependencias e inicia el servidor de desarrollo:

```bash
cd Web
npm install
npm run dev
```

La web se conecta a la API en `http://localhost:7070`.

### Aplicación móvil

Antes de iniciarla, edita `Mobile/service/Api.js` y reemplaza `tu_ip` en `baseUrl` por la dirección IP local del equipo donde corre la API. El dispositivo móvil y el equipo deben estar en la misma red.

```bash
cd Mobile
npm install
npx expo start
```

Abre la aplicación con Expo Go (SDK 51) o selecciona un emulador desde Expo. También puedes iniciar directamente con `npm run android` o `npm run ios`.

## Referencias

- [Enunciado del trabajo](https://github.com/unq-ui/material/tree/master/TPs/2024s2)
- [Modelo utilizado por la API](https://github.com/unq-ui/mercadolibre-model)

## Capturas del proyecto

### Catálogo de productos

<img src="screenshots/catalogo-productos.png" alt="Catálogo de productos" width="700">

### Detalle del producto

<img src="screenshots/detalle-producto.png" alt="Detalle de un producto" width="700">

### Carrito de compras

<img src="screenshots/carrito.png" alt="Carrito de compras en la aplicación móvil" width="300">

## Consideraciones

No se deben subir al repositorio archivos `.iml`, la carpeta `/target`, la carpeta `/node_modules` ni archivos `.log`.
