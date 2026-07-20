'use client'

import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function SignupPage() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    const res = await signIn('credentials', {
      name,
      email,
      redirect: false,
    })
    setLoading(false)
    if (res?.ok) router.push('/dashboard')
  }

  return (
    <div className="max-w-md mx-auto px-4 py-20">
      <h1 className="text-2xl font-bold mb-6 text-center">Criar conta</h1>

      <button
        onClick={() => signIn('google', { callbackUrl: '/dashboard' })}
        className="w-full mb-4 py-3 border dark:border-slate-600 rounded-lg font-semibold hover:bg-gray-50 dark:hover:bg-slate-800"
      >
        Cadastrar com Google
      </button>

      <div className="text-center text-sm text-gray-500 my-4">ou</div>

      <form onSubmit={handleSignup} className="space-y-4">
        <input
          type="text"
          required
          placeholder="Seu nome"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full px-4 py-3 border dark:border-slate-600 rounded-lg bg-transparent"
        />
        <input
          type="email"
          required
          placeholder="seu@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-3 border dark:border-slate-600 rounded-lg bg-transparent"
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 disabled:opacity-60"
        >
          {loading ? 'Criando conta...' : 'Criar conta'}
        </button>
      </form>

      <p className="text-center text-sm text-gray-500 mt-6">
        Já tem conta?{' '}
        <Link href="/auth/login" className="text-purple-600 font-semibold">
          Entrar
        </Link>
      </p>
    </div>
  )
}
