// Conexión a PostgreSQL
const { Pool } = require('pg');
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  // O usa configuración manual
  // user, password, host, port, database
});
module.exports = pool;