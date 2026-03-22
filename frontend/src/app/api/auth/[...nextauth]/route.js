import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: "Email", type: "email", placeholder: "name@company.com" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials, req) {
        // Authenticate against database
        // const user = await prisma.user.findUnique({ where: { email: credentials.email }})
        // if (user && bcrypt.compareSync(credentials.password, user.password)) {
        //   return user
        // }
        // return null
        
        // Mock success
        if (credentials?.email === "admin@callingmaster.com") {
          return { id: "1", name: "Admin User", email: "admin@callingmaster.com" }
        }
        return { id: "2", name: "John Doe", email: credentials.email }
      }
    })
  ],
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async session({ session, token }) {
      session.user.id = token.id;
      return session;
    },
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
      }
      return token;
    }
  },
  pages: {
    signIn: '/login',
  }
}

const handler = NextAuth(authOptions)

export { handler as GET, handler as POST }
