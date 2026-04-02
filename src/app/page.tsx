'use client'

import { useState } from "react";
import Link from "next/link";
import AuthModal from "@/components/AuthModal";


export default function LandingPage() {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authType, setAuthType] = useState<"login" | "register">('login');
  const toggleAuthType = () => {
    setAuthType(prev => prev === 'login' ? 'register' : 'login');
  };

  const openModal = (type: 'login' | 'register') => {
    setAuthType(type);
    setIsAuthOpen(true);
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans">
      <nav className="flex justify-between items-center p-6 max-w-6xl mx-auto">
        <div>
          FinanceFlow    
        </div>
        <div className="flex items-center gap-x-8"> 
          <button className="cursor-pointer" onClick={() => openModal('login')}>Log In</button>
          <button className="cursor-pointer" onClick={() => openModal('register')}>Join Us</button>
        </div>
      </nav>

      <main className="flex flex-col items-center justify-center text-center px-4 pt-20 pb-32">
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
          Take Control of Your <br />
          <span className="bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent">
            Financial Future
          </span>
        </h1>

        <div className="flex flex-col sm:flex-row gap-4">
          <button
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl text-lg font-semibold shadow-lg shadow-blue-900/20 transition-all hover:scale-105 cursor-pointer"
            onClick={() => openModal('register')}
          >
            Get Started — It`s Free
          </button>
          <Link href='/about' className="bg-gray-800 hover:bg-gray-700 text-white px-8 py-4 rounded-2xl text-lg font-semibold transition-all">
            Learn More
          </Link>
        </div>

        <div className="mt-20 relative">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl blur opacity-20"></div>
          <div className="relative bg-gray-800 border border-gray-700 p-2 rounded-2xl shadow-2xl">
            <div className="bg-gray-900 rounded-xl p-8 border border-gray-700">
               <p className="text-blue-400 font-mono">Total Balance: +12,450.00</p>
            </div>
            </div>
          </div>
      </main>

      <AuthModal
        isOpen={isAuthOpen}
        type={authType}
        onClose={() => setIsAuthOpen(false)}
        onToggle={toggleAuthType}
        />
    </div>
  );
}
