// middleware.ts
import { withAuth } from "next-auth/middleware";

export default withAuth({
  pages: {
    signIn: "/", // Redirige vers l'accueil (où est ta pop-up) si non connecté
  },
});

export const config = { 
  // Les routes protégées
  matcher: ["/dashboard/:path*"] 
};