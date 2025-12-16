// src/app/page.tsx
"use client";

import { useModal } from "@/hooks/useModal";
import Modal from "@/components/ui/Modal";
import LoginForm from "@/components/auth/LoginForm";

export default function Home() {
  const { isOpen, open, close } = useModal();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50">
      <div className="text-center">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Système de Connexion</h1>
        <p className="text-gray-500 mb-8">Cliquez sur le bouton ci-dessous pour tester la pop-up.</p>
        
        <button 
          onClick={open}
          className="px-10 py-4 bg-blue-600 text-white font-bold rounded-2xl shadow-xl shadow-blue-200 hover:bg-blue-700 hover:-translate-y-1 transition-all"
        >
          Se connecter
        </button>
      </div>

      <Modal isOpen={isOpen} onClose={close}>
        <LoginForm />
      </Modal>
    </main>
  );
}