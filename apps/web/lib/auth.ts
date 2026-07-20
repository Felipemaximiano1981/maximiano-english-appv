import { NextAuthOptions } from 'next-auth'
import GoogleProvider from 'next-auth/providers/google'
import CredentialsProvider from 'next-auth/providers/credentials'
import { prisma } from './db'

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_ID as string,
      clientSecret: process.env.GOOGLE_SECRET as string,
    }),
    CredentialsProvider({
      name: 'Email',
      credentials: {
        email: { label: 'Email', type: 'email' },
        name: { label: 'Nome', type: 'text' },
      },
      async authorize(credentials) {
        if (!credentials?.email) return null

        const user = await prisma.user.upsert({
          where: { email: credentials.email },
          update: {},
          create: {
            email: credentials.email,
            name: credentials.name || credentials.email.split('@')[0],
          },
        })

        return { id: user.id, email: user.email, name: user.name }
      },
    }),
  ],
  session: {
    strategy: 'jwt',
  },
  pages: {
    signIn: '/auth/login',
  },
  callbacks: {
    async signIn({ user }) {
      if (!user.email) return false

      await prisma.user.upsert({
        where: { email: user.email },
        update: { name: user.name || undefined },
        create: {
          email: user.email,
          name: user.name || user.email.split('@')[0],
        },
      })

      return true
    },
    async session({ session }) {
      if (session.user?.email) {
        const dbUser = await prisma.user.findUnique({
          where: { email: session.user.email },
        })
        if (dbUser) {
          ;(session.user as any).id = dbUser.id
          ;(session.user as any).plan = dbUser.plan
        }
      }
      return session
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
}
