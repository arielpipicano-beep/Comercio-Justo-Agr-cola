```markdown
# Guía: Ejecutar prototipo localmente

### Prerrequisitos
- Node.js y npm instalados
- PostgreSQL corriendo (configura DB en .env)
- Git instalado

### Pasos

1. Clonar el repositorio:
   ```
   git clone https://github.com/tuusuario/plataforma-comercio-justo.git
   cd plataforma-comercio-justo
   ```

2. Instalar dependencias backend y frontend:
   ```
   npm install
   cd client
   npm install
   cd ..
   ```

3. Crear base de datos y tablas en PostgreSQL:
   ```
   psql -U tuusuario -d nombredb -f schema.sql
   ```

4. Configurar archivo `.env` en la carpeta raíz con:
   ```
   DATABASE_URL=postgres://usuario:clave@localhost:5432/nombredb
   JWT_SECRET=tu_secreto_jwt
   ```

5. Ejecutar el backend y el frontend (en paralelo):
   ```
   npm run dev
   ```

6. Abrir en navegador: [http://localhost:3000](http://localhost:3000)

7. Registrar cuentas, crear productos, realizar pedidos. ¡Ya puedes probar el prototipo!

### Extender el sistema
- Personaliza estilos en `client/src/`
- Agrega nuevos módulos usando la estructura existente
- Puedes subir imágenes en el backend usando multer o similar

```