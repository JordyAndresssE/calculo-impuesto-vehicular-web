# Frontend de Matriculación Vehicular

Evaluación de la materia de Programación Web (frontend). Aplicación en Angular que consume la API de matriculación vehicular para registrar vehículos y consultar su impuesto y su código de revisión. La API está en el repositorio `matriculacion-vehicular-api-fastapi`.

## Tecnologías

- Angular 20 con renderizado del lado del servidor
- TypeScript y SCSS
- HttpClient para consumir la API REST

## Estructura

El proyecto está en `matriculacion_frontend/`:

- `src/app/models/vehiculo.model.ts`: modelo del vehículo.
- `src/app/services/vehiculo.service.ts`: consumo de `GET /vehiculos` y `POST /vehiculos`.
- `src/app/app.ts` y `src/app/app.html`: formulario de registro y listado de vehículos en el componente raíz.

## Ejecución

Requiere Node.js y la API en ejecución en `http://localhost:8000`.

```bash
cd matriculacion_frontend
npm install
npm start
```

La aplicación queda disponible en `http://localhost:4200`.
