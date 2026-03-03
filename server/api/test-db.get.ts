import { getDb } from '../../db/mssql'

export default defineEventHandler(async (event) => {
  try {
    const db = await getDb()
    
    // Consulta SQL pura
    const result = await db.request()
      .query('SELECT 1 AS Number, GETDATE() AS CurrentDateTime')
    
    return result.recordset
  } catch (error) {
    console.error(error)
    throw createError({
      statusCode: 500,
      statusMessage: 'Error conectando a SQL Server',
      data: error
    })
  }
})