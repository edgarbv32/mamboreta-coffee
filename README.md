# Mamboretá Coffee

Sitio web de **Mamboretá Coffee**, cafetería/brunch ubicada en Durango, México. Frontend estático (HTML, CSS y JavaScript vanilla) con funciones serverless en `/api`, listo para desplegarse en [Vercel](https://vercel.com).

**Demo en vivo:** [mamboreta-coffee.vercel.app](https://mamboreta-coffee.vercel.app)

## Estructura del proyecto

```
├── api/                  # Funciones serverless (Vercel Functions)
│   ├── login.js          # Valida formato de credenciales de inicio de sesión
│   ├── register.js       # Valida datos de registro de usuario
│   ├── reservations.js   # Valida y procesa solicitudes de reservación
│   └── reviews.js        # Procesa el formulario de reseñas
├── css/                  # Hojas de estilo por página + base.css compartido
├── js/
│   ├── main.js           # Menú móvil y animaciones al hacer scroll
│   └── forms.js          # Validación y envío de formularios
├── images/               # Imágenes de platillos, logos e iconos
├── videos/               # Videos de ambiente/platillos
├── index.html            # Página de inicio
├── menu.html             # Menú de platillos y bebidas
├── reservaciones.html    # Formulario de reservaciones
├── resenas.html          # Formulario de reseñas/comentarios
├── ingresar.html         # Inicio de sesión
├── registrarse.html      # Registro de nuevos usuarios
├── 404.html              # Página de error personalizada
└── package.json
```

## Requisitos

- [Node.js](https://nodejs.org/) 18 o superior
- [Vercel CLI](https://vercel.com/docs/cli) para ejecutar las funciones serverless en local

## Desarrollo local

```bash
npm install -g vercel   # si no la tienes instalada
vercel dev
```

Esto levanta el sitio junto con las funciones de `/api` en `http://localhost:3000`.

> Si solo necesitas ver el frontend estático (sin probar los formularios), puedes abrir los archivos `.html` directamente o servirlos con cualquier servidor estático (por ejemplo, la extensión Live Server de VS Code, ya configurada en `.vscode/settings.json`).

## Estado actual

- Los formularios de inicio de sesión, registro, reservaciones y reseñas están conectados a funciones serverless (`/api`) que **validan los datos pero aún no los persisten** en una base de datos — quedan registrados en el log del servidor como paso previo a integrar almacenamiento real.
- Contenido, imágenes y textos siguen en proceso de reemplazo del placeholder original.

## Despliegue

El proyecto ya está publicado en Vercel: [mamboreta-coffee.vercel.app](https://mamboreta-coffee.vercel.app)

Para volver a desplegar tras hacer cambios:

```bash
vercel --prod
```
