```plaintext
USUARIO
  |--< PRODUCTO
          |--< PEDIDO >-- USUARIO (consumidor)
          |--< TRAZABILIDAD
```
- USUARIO: id, nombre, email, password, rol (productor/consumidor)
- PRODUCTO: id, user_id, nombre, descripcion, precio, cantidad, imagen, lot_code
- PEDIDO: id, product_id, consumer_id, cantidad, total, status, fecha
- TRAZABILIDAD: id, product_id, lot_code, origen, fecha_cosecha, validado