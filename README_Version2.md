# Plataforma de Comercio Justo para Pequeños Productores Agrícolas

Prototipo de plataforma web para el comercio justo entre productores agrícolas y consumidores. Proyecto de grado UNAD.

## Instalación y ejecución

1. Clona el repositorio y entra en la carpeta raíz.
2. Instala dependencias backend y cliente:
   ```
   npm install
   cd client
   npm install
   cd ..
   ```
3. Configura las variables en `.env` (ver `.env.example`).
4. Crea la base de datos PostgreSQL y ejecuta `schema.sql`.
5. Ejecuta ambos servidores:
   ```
   npm run dev
   ```
6. Accede en `http://localhost:3000`

## Endpoints principales

- `/api/users/register`
- `/api/users/login`
- `/api/products/list`
- `/api/orders`
- `/api/trace/:id`

## Autores

- Esthephanie Yurley Castellanos Pérez
- Ariel Pipicano Gómez