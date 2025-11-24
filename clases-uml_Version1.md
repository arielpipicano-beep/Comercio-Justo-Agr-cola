```plaintext
+----------------+        +------------------+
|    Usuario     |        |    Producto      |
+----------------+        +------------------+
| id             |<>------| id               |
| name           |   1    | user_id          |   * (Productor tiene muchos productos)
| email          |        | name             |
| password       |        | description      |
| role           |        | price            |
+----------------+        | quantity         |
                          | image_url        |
                          | lot_code         |
                          +------------------+
                                 | 1
                                 |        
                           +------------+
                           | Trazabilidad|
                           +------------+
                           | id         |
                           | product_id |
                           | lot_code   |
                           | origin     |
                           | harvest_date|
                           | validated  |
                           +------------+
                                 ^
                                 | 1
                           +------------+
                           |  Pedido    |
                           +------------+
                           | id         |
                           | product_id |
                           | consumer_id|
                           | quantity   |
                           | total      |
                           | status     |
                           | created_at |
                           +------------+
```