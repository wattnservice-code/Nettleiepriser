import { AuthOptions } from 'next-auth'
import AzureADProvider from 'next-auth/providers/azure-ad'

export const authOptions: AuthOptions = {
  providers: [
    AzureADProvider({
      clientId: process.env.AZURE_AD_CLIENT_ID!,
      clientSecret: process.env.AZURE_AD_CLIENT_SECRET!,
      // 'common' tillater innlogging fra alle Entra-tenants (inkl. guest-brukere).
      // Bytt til AZURE_AD_TENANT_ID for å begrense til kun din tenant.
      tenantId: 'common',
    }),
  ],
  callbacks: {
    async session({ session, token }) {
      if (session.user && token.sub) {
        session.user.id = token.sub
        // @ts-expect-error - legg til tenant-info i session
        session.user.tenantId = token.tid as string | undefined
      }
      return session
    },
    async jwt({ token, account }) {
      if (account) {
        token.tid = account.tenantId
      }
      return token
    },
  },
  pages: {
    signIn: '/logg-inn',
    error: '/logg-inn',
  },
  secret: process.env.NEXTAUTH_SECRET,
}
