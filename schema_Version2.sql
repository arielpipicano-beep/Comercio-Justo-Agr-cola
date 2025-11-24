-- Modelo base de datos PostgreSQL
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(80) NOT NULL,
  email VARCHAR(120) UNIQUE NOT NULL,
  password VARCHAR(180) NOT NULL,
  role VARCHAR(20) DEFAULT 'producer'
);

CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  name VARCHAR(80),
  description TEXT,
  price NUMERIC,
  quantity INTEGER,
  image_url TEXT,
  lot_code VARCHAR(20),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  product_id INTEGER REFERENCES products(id),
  consumer_id INTEGER REFERENCES users(id),
  quantity INTEGER,
  total NUMERIC,
  status VARCHAR(20) DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE traceability (
  id SERIAL PRIMARY KEY,
  product_id INTEGER REFERENCES products(id),
  lot_code VARCHAR(20),
  origin TEXT,
  harvest_date DATE,
  validated BOOLEAN DEFAULT FALSE
);