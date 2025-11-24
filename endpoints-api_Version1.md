```plaintext
USUARIOS
POST   /api/users/register      -> Crear usuario
POST   /api/users/login         -> Login

PRODUCTOS
GET    /api/products/list       -> Listar todos los productos
POST   /api/products            -> Crear producto (productor)
GET    /api/products/:id        -> Ver detalle producto

PEDIDOS
POST   /api/orders              -> Crear pedido (consumidor)
GET    /api/orders              -> Listar pedidos del usuario
PATCH  /api/orders/:id          -> Cambiar estado pedido (productor)

TRAZABILIDAD
GET    /api/trace/:id           -> Consultar trazabilidad por producto

ADMIN
GET    /api/admin/report        -> Generar estadísticas (solo admin)
```