import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { InMemoryAuthRepository } from "@/core/infrastructure/repositories/auth-repository";

const authRepository = new InMemoryAuthRepository();

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        const user = await authRepository.authenticate({
          email: credentials.email,
          password: credentials.password
        });
        
        return user;
      }
    })
  ],
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role;
      }
      return token;
    },
    async session({ session, token }) {
      if (token) {
        session.user.role = token.role;
      }
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET || "your-super-secret-key-change-this-in-production",
});

export { handler as GET, handler as POST };
