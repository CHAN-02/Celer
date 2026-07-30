# Celer

Sistema backend diseñado para la administración integral de pedidos en tiendas de comida. La aplicación permite gestionar el flujo de órdenes desde su recepción hasta la entrega, asegurando que los repartidores realicen el proceso de distribución correctamente.

## Arquitectura del Proyecto
Este proyecto sigue una arquitectura de capas para garantizar la escalabilidad y el mantenimiento del código:

*   **`controllers/`**: Maneja las peticiones entrantes y envía las respuestas al cliente.
*   **`services/`**: Contiene la lógica de negocio y las operaciones con la base de datos.
*   **`routes/`**: Define los endpoints de la API.
*   **`middlewares/`**: Filtros de seguridad y validaciones (ej. `validateJson.js`).
*   **`config/`**: Configuraciones generales y conexión a la base de datos.
*   **`utils/`**: Funciones auxiliares reutilizables.

## Reglas de Desarrollo
1.  **Separación de Responsabilidades**: No se debe incluir lógica de negocio directamente en los controladores.
2.  **Seguridad**: Toda credencial sensible debe ser gestionada mediante variables de entorno (`.env`).
3.  **Consistencia**: Todas las respuestas de la API deben seguir un formato JSON estándar.
4.  **Validación**: Todas las peticiones entrantes son validadas por middlewares antes de procesarse.

## Cómo ejecutar el proyecto
1. Instalar dependencias: `npm install`
2. Ejecutar en modo desarrollo: `npm run dev`## Estructura del Proyecto 
- frontend/web: Aplicacion web para administradores (Disenos de Stitch). 
- frontend/web/vistas/inicio.html: Vista de inicio (Dashboard) para administradores. 
- frontend/web/vistas/auth.html: Vista de inicio de sesion y registro para administradores. 
