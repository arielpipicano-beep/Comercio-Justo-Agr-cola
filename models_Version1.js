// User
class User {
  constructor(id, name, email, password, role) {
    this.id = id
    this.name = name
    this.email = email
    this.password = password
    this.role = role // 'producer' or 'consumer'
  }
}

// Product
class Product {
  constructor(id, user_id, name, description, price, quantity, image_url, lot_code) {
    this.id = id
    this.user_id = user_id
    this.name = name
    this.description = description
    this.price = price
    this.quantity = quantity
    this.image_url = image_url
    this.lot_code = lot_code
  }
}

// Order
class Order {
  constructor(id, product_id, consumer_id, quantity, total, status, created_at) {
    this.id = id
    this.product_id = product_id
    this.consumer_id = consumer_id
    this.quantity = quantity
    this.total = total
    this.status = status
    this.created_at = created_at
  }
}

// Traceability
class Traceability {
  constructor(id, product_id, lot_code, origin, harvest_date, validated) {
    this.id = id
    this.product_id = product_id
    this.lot_code = lot_code
    this.origin = origin
    this.harvest_date = harvest_date
    this.validated = validated
  }
}