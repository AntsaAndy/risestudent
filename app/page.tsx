// src/app/page.tsx
"use client";

import { useModal } from "@/hooks/useModal";
import Modal from "@/components/ui/Modal";
import LoginForm from "@/components/auth/LoginForm";
import { ArrowRight, ShieldCheck, Zap, Globe } from "lucide-react";

export default function Home() {
  const { isOpen, open, close } = useModal();

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* --- NAVBAR --- */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-blue-200">
            S
          </div>
          <span className="text-xl font-bold tracking-tight">System.io</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          <a href="#" className="hover:text-blue-600 transition">Produits</a>
          <a href="#" className="hover:text-blue-600 transition">Solutions</a>
          <a href="#" className="hover:text-blue-600 transition">Tarifs</a>
        </div>

        <button 
          onClick={open}
          className="px-6 py-2.5 bg-blue-50 text-blue-600 font-bold rounded-full hover:bg-blue-100 transition-all active:scale-95"
        >
          Se connecter
        </button>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
              </span>
              NOUVELLE VERSION 2.0 DISPONIBLE
            </div>
            <h1 className="text-6xl lg:text-7xl font-extrabold leading-[1.1] mb-6 text-gray-900">
              Gérez vos projets avec <span className="text-blue-600">élégance.</span>
            </h1>
            <p className="text-lg text-gray-500 mb-10 max-w-lg leading-relaxed">
              La plateforme tout-en-un pour les designers et développeurs. Sécurisée, rapide et incroyablement intuitive.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={open}
                className="px-8 py-4 bg-blue-600 text-white font-bold rounded-2xl shadow-xl shadow-blue-200 hover:bg-blue-700 hover:-translate-y-1 transition-all flex items-center gap-2"
              >
                Démarrer gratuitement <ArrowRight size={20} />
              </button>
              <button className="px-8 py-4 bg-white text-gray-900 border border-gray-200 font-bold rounded-2xl hover:bg-gray-50 transition-all">
                Voir la démo
              </button>
            </div>
          </div>

          {/* Visuel décoratif à droite */}
          <div className="relative">
            <div className="absolute inset-0 bg-blue-400/20 blur-[120px] rounded-full"></div>
            <div className="relative bg-gradient-to-tr from-blue-600 to-blue-400 rounded-[3rem] p-1 shadow-2xl rotate-2">
              <div className="bg-white rounded-[2.8rem] p-8 min-h-[400px] flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Zap className="text-blue-600" size={40} fill="currentColor" />
                  </div>
                  <p className="font-bold text-xl text-gray-800">Interface Intuitive</p>
                  <p className="text-gray-400 text-sm">Prêt à l'emploi en quelques secondes</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FEATURES MINI --- */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-3 gap-12">
          {/* Feature 1 */}
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center text-blue-600">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h3 className="font-bold mb-2 text-gray-900">Sécurité Totale</h3>
              <p className="text-sm text-gray-500">Vos données sont cryptées de bout en bout avec les standards les plus élevés.</p>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center text-blue-600">
              <Zap size={24} />
            </div>
            <div>
              <h3 className="font-bold mb-2 text-gray-900">Performance Cloud</h3>
              <p className="text-sm text-gray-500">Une infrastructure mondiale pour une vitesse d'accès instantanée partout.</p>
            </div>
          </div>

          {/* Feature 3 */}
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center text-blue-600">
              <Globe size={24} />
            </div>
            <div>
              <h3 className="font-bold mb-2 text-gray-900">Multi-plateforme</h3>
              <p className="text-sm text-gray-500">Accédez à votre compte depuis votre mobile, tablette ou ordinateur.</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* --- MODAL --- */}
      <Modal isOpen={isOpen} onClose={close}>
        <LoginForm />
      </Modal>
    </div>
  );
}