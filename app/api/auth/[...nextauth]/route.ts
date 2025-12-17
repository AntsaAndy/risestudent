// src/app/api/auth/[...nextauth]/route.ts
import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        // Ici, tu devrais normalement vérifier dans ta base de données
        // Exemple statique pour le test :
        if (credentials?.email === "admin@test.com" && credentials?.password === "123456") {
          return { id: "1", name: "Admin", email: "admin@test.com" };
        }
        return null; // Retourne null si les identifiants sont faux
      }
    })
  ],
  session: {
    strategy: "jwt", // Utilisation du JWT pour la session
  },
  pages: {
    signIn: "/", // Redirige vers la home si besoin de se connecter
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) token.id = user.id;
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).id = token.id;
      }
      return session;
    },
  },
});

export { handler as GET, handler as POST };