import sql from 'mssql'

const config = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  server: process.env.DB_SERVER || 'localhost', // Ej: 'localhost' o '192.168.1.5'
  database: process.env.DB_NAME,
  port: parseInt(process.env.DB_PORT || '1433', 10),
  options: {
    encrypt: true, // Usar true si conectas a Azure
    trustServerCertificate: true // Crucial para desarrollo local
  }
}

let pool: sql.ConnectionPool | null = null

export const getDb = async () => {
  if (pool) return pool
  pool = await sql.connect(config)
  return pool
}