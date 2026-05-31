import sql from 'mssql'

// Fabric SQL Endpoint bruker Azure AD Service Principal for server-side tilgang.
// Denne modulen kan bare importeres i Server Components og API routes (ikke client-side).

const fabricConfig: sql.config = {
  server: process.env.FABRIC_SQL_ENDPOINT!,
  database: process.env.FABRIC_DATABASE!,
  port: 1433,
  authentication: {
    type: 'azure-active-directory-service-principal-secret',
    options: {
      clientId: process.env.FABRIC_SP_CLIENT_ID!,
      clientSecret: process.env.FABRIC_SP_CLIENT_SECRET!,
      tenantId: process.env.FABRIC_SP_TENANT_ID!,
    },
  },
  options: {
    encrypt: true,
    trustServerCertificate: false,
    connectTimeout: 30000,
    requestTimeout: 30000,
  },
}

// Gjenbruker én connection pool per prosess (Next.js dev hot-reload safe)
declare global {
  // eslint-disable-next-line no-var
  var _fabricPool: sql.ConnectionPool | undefined
}

export async function getPool(): Promise<sql.ConnectionPool> {
  if (global._fabricPool?.connected) {
    return global._fabricPool
  }
  const pool = new sql.ConnectionPool(fabricConfig)
  await pool.connect()
  global._fabricPool = pool
  return pool
}
