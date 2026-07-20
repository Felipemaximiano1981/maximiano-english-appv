'use client'

import Link from 'next/link'
import { useSession, signOut } from 'next-auth/react'
import { useState } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'

export default function Header() {
  const { data: session } = useSession()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-slate-900 shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold">ME</span>
          </div>
          <span className="font-bold text-xl">Maximiano</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link href="/courses" className="text-gray-600 hover:text-purple-600">
            Cursos
          </Link>
          <Link href="/pricing" className="text-gray-600 hover:text-purple-600">
            Preços
          </Link>
          <Link href="/#sobre" className="text-gray-600 hover:text-purple-600">
            Sobre
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-4">
          {session ? (
            <>
              <Link href="/dashboard" className="text-gray-600 hover:text-purple-600">
                Dashboard
              </Link>
              <button
                onClick={() => signOut()}
                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
              >
                Sair
              </button>
            </>
          ) : (
            <>
              <Link href="/auth/login" className="text-gray-600 hover:text-purple-600">
                Entrar
              </Link>
              <Link
                href="/auth/signup"
                className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
              >
                Cadastrar
              </Link>
            </>
          )}
        </div>

        <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </nav>

      {isMenuOpen && (
        <div className="md:hidden bg-white dark:bg-slate-800 border-t p-4">
          <nav className="flex flex-col gap-4">
            <Link href="/courses">Cursos</Link>
            <Link href="/pricing">Preços</Link>
            <Link href="/#sobre">Sobre</Link>
            {session ? (
              <>
                <Link href="/dashboard">Dashboard</Link>
                <button onClick={() => signOut()} className="text-left">
                  Sair
                </button>
              </>
            ) : (
              <>
                <Link href="/auth/login">Entrar</Link>
                <Link href="/auth/signup">Cadastrar</Link>
              </>
            )}
          </nav>
        </div>
      )}
    </header>
  )
}
