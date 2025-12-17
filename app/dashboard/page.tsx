// src/app/dashboard/page.tsx
"use client";
import { useSession, signOut } from "next-auth/react";
import { redirect } from "next/navigation";

export default function Dashboard() {
  const { data: session, status } = useSession();

  if (status === "unauthenticated") {
    redirect("/"); // Sécurité supplémentaire côté client
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">Tableau de bord</h1>
      <p className="mt-4 text-gray-600">Bienvenue, {session?.user?.email}</p>
      
      <button 
        onClick={() => signOut({ callbackUrl: "/" })}
        className="mt-6 px-4 py-2 bg-red-500 text-white rounded-lg"
      >
        Se déconnecter
      </button>
    </div>
  );
}