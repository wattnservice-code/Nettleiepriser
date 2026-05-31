import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Fabric SQL (mssql) runs only on the server side
  serverExternalPackages: ['mssql'],
}

export default nextConfig
