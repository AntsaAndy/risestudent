// src/components/auth/LoginForm.tsx
"use client";

import { useState } from "react";
import { User, Lock, EyeOff, Mail, BadgeCheck } from "lucide-react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function LoginForm() {
  const [isLogin, setIsLogin] = useState(true); 
  // à l'intérieur du composant
const router = useRouter();

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  alert("Le bouton fonctionne !"); 
  setIsLogin(true);
  const result = await signIn("credentials", {
    email: "admin@test.com", 
    password: "123456",
    redirect: false,
  });

  if (result?.error) {
    alert("Erreur de connexion !");
  } else {
    router.push("/dashboard"); // Makany amn dashboard
    router.refresh();
  }
};
  return (
    <div className="flex w-full h-full transition-all duration-500">
      {/* CÔTÉ GAUCHE : Formulaire */}
      <div className="w-full md:w-1/2 p-10 lg:p-16 flex flex-col justify-center bg-white">
        {/* Logo */}
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 bg-gradient-to-tr from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-md">
            S
          </div>
          <span className="font-semibold text-gray-700 tracking-tight">Logo</span>
        </div>

        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          {isLogin ? "Bienvenue" : "Crée votre compte"}
        </h2>
        <p className="text-gray-400 text-sm mb-8 font-medium">
          {isLogin ? "Connectez-vous en entrant les informations ci-dessous" : "Rejoignez-nous en remplissant le formulaire ci-dessous"}
        </p>

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          {/* Champ Nom (uniquement pour Sign Up) */}
          {!isLogin && (
            <div className="relative animate-in slide-in-from-left duration-300">
              <BadgeCheck className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Full Name" 
                className="w-full bg-blue-50/50 border border-transparent rounded-full py-3.5 pl-12 pr-4 text-sm focus:ring-2 focus:ring-blue-400 focus:bg-white transition-all outline-none text-gray-700"
              />
            </div>
          )}

          <div className="relative">
            {isLogin ? (
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            ) : (
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            )}
            <input 
              type="email" 
              placeholder={isLogin ? "Username or Email" : "Email Address"} 
              className="w-full bg-blue-50/50 border border-transparent rounded-full py-3.5 pl-12 pr-4 text-sm focus:ring-2 focus:ring-blue-400 focus:bg-white transition-all outline-none text-gray-700"
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input 
              type="password" 
              placeholder="••••••••" 
              className="w-full bg-blue-50/50 border border-transparent rounded-full py-3.5 pl-12 pr-12 text-sm focus:ring-2 focus:ring-blue-400 focus:bg-white transition-all outline-none text-gray-700"
            />
            <EyeOff className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300 w-5 h-5 cursor-pointer hover:text-blue-500 transition" />
          </div>

          {isLogin && (
            <div className="flex items-center justify-between text-xs font-semibold px-2">
              <label className="flex items-center gap-2 text-gray-400 cursor-pointer group">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-blue-500 focus:ring-blue-500" />
                <span className="group-hover:text-gray-600">Se souvenir de moi</span>
              </label>
              <a href="#" className="text-gray-400 hover:text-blue-500 transition">Mot de passe oubliée ?</a>
            </div>
          )}

          <div className="flex items-center gap-4 pt-6">
            <button className="px-10 py-3.5 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-full shadow-lg shadow-blue-200 transition-all transform active:scale-95">
              {isLogin ? "Connexion" : "Inscription"}
            </button>
            <button 
              type="button" 
              onClick={() => setIsLogin(!isLogin)}
              className="text-sm font-bold text-blue-500 hover:text-blue-700 transition"
            >
              {isLogin ? "incription" : "Vous avez deja une compte ?"}
            </button>
          </div>
        </form> 
      </div>

      {/* CÔTÉ DROIT : Visuel (Reste le même mais on peut changer la couleur pour le Sign Up) */}
      <div className={`hidden md:flex w-1/2 relative items-center justify-center overflow-hidden transition-colors duration-700 ${isLogin ? 'bg-blue-500' : 'bg-indigo-600'}`}>
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
        
        {/* Illustration stylisée */}
        <div className="relative z-10 w-64 h-64 flex items-center justify-center">
          <div className="absolute w-72 h-44 bg-white/20 backdrop-blur-md rounded-2xl border border-white/20 -rotate-12 translate-x-4 shadow-xl"></div>
          <div className="absolute w-72 h-44 bg-white/30 backdrop-blur-md rounded-2xl border border-white/30 -rotate-12 -translate-y-4 shadow-xl"></div>
          <div className="absolute w-72 h-44 bg-white/40 backdrop-blur-md rounded-2xl border border-white/40 -rotate-12 -translate-y-8 -translate-x-4 shadow-2xl flex items-center justify-center">
             <div className="w-16 h-1 bg-white/50 rounded-full mb-2"></div>
          </div>
        </div>
      </div>
    </div>
  );
}