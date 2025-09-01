'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, User, LogIn, UserPlus } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-gray-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-2 rounded-lg">
                <span className="text-xl font-bold">CCPIX</span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-300 hover:text-white transition-colors">
              Início
            </Link>
            <Link href="/catalogo" className="text-gray-300 hover:text-white transition-colors">
              Catálogo
            </Link>
            <Link href="/afiliados" className="text-gray-300 hover:text-white transition-colors flex items-center space-x-1">
              <span>Programa de Afiliados</span>
              <span className="bg-blue-500 text-xs px-2 py-1 rounded-full">Novo</span>
            </Link>
          </nav>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Link 
              href="/login" 
              className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors"
            >
              <LogIn size={18} />
              <span>Login</span>
            </Link>
            <Link 
              href="/cadastro" 
              className="flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-purple-600 px-4 py-2 rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all"
            >
              <UserPlus size={18} />
              <span>Cadastro</span>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-300 hover:text-white"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t border-gray-700">
              <Link 
                href="/" 
                className="block px-3 py-2 text-gray-300 hover:text-white transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Início
              </Link>
              <Link 
                href="/catalogo" 
                className="block px-3 py-2 text-gray-300 hover:text-white transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Catálogo
              </Link>
              <Link 
                href="/afiliados" 
                className="block px-3 py-2 text-gray-300 hover:text-white transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Programa de Afiliados
              </Link>
              <div className="border-t border-gray-700 pt-4">
                <Link 
                  href="/login" 
                  className="block px-3 py-2 text-gray-300 hover:text-white transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Login
                </Link>
                <Link 
                  href="/cadastro" 
                  className="block px-3 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg mx-3 mt-2 text-center"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Cadastro
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

