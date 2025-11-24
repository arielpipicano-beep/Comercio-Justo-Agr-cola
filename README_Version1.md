```markdown
# Plataforma de Comercio Justo para Pequeños Productores Agrícolas

Proyecto de grado de Ingeniería de Sistemas - UNAD

## Descripción
Prototipo web que permite la interacción directa entre pequeños productores agrícolas y consumidores, implementando trazabilidad básica, gestión de pedidos y seguridad.

## Características principales

- Registro y autenticación de usuarios (productores, consumidores)
- Gestión y catálogo digital de productos agrícolas
- Módulo de trazabilidad por lote y origen
- Simulación de pedidos y transacciones
- Paneles diferenciados por tipo de usuario
- Arquitectura cliente-servidor, API RESTful y base de datos relacional

## Stack Tecnológico

- Backend: Node.js + Express
- Frontend: React.js
- Base de datos: PostgreSQL
- Seguridad: JWT, bcrypt
- Despliegue: Render, Railway, Heroku (versión prototipo)

## Instalación y ejecución

1. Clona el repositorio
   ```
   git clone https://github.com/tuusuario/plataforma-comercio-justo.git
   cd plataforma-comercio-justo
   ```

2. Instala dependencias
   ```
   npm install
   cd client
   npm install
   cd ..
   ```

3. Configura el archivo `.env` en la raíz:
   ```
   DATABASE_URL=postgres://usuario:clave@localhost:5432/nombredb
   JWT_SECRET=tu_secreto_jwt
   ```

4. Crea la base de datos y tablas con `schema.sql`:
   ```
   psql -U tuusuario -d nombredb -f schema.sql
   ```

5. Ejecuta ambos servidores (dev):
   ```
   npm run dev
   ```

6. Accede en `http://localhost:3000`

## Estructura del código

```
/client         --> Frontend React
/routes         --> Rutas de API Express
/db.js          --> Conexión a DB
/schema.sql     --> Modelo de BD
```

## Modelos principales

- **Usuario**
- **Producto**
- **Pedido**
- **Trazabilidad**

## Endpoints principales

- `/api/users/register`: registro
- `/api/users/login`: login
- `/api/products/list`: catálogo
- `/api/orders`: pedidos
- `/api/trace/:id`: trazabilidad

## Créditos

- Esthephanie Yurley Castellanos Pérez
- Ariel Pipicano Gómez
- Tutor: Ruben Dario Ordoñez

Proyecto de Ingeniería de Sistemas - UNAD

```