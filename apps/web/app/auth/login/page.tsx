'use client'

import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleCredentialsLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    const res = await signIn('credentials', {
      email,
      redirect: false,
    })
    setLoading(false)
    if (res?.ok) router.push('/dashboard')
  }

  return (
    <div className="max-w-md mx-auto px-4 py-20">
      <h1 className="text-2xl font-bold mb-6 text-center">Entrar</h1>

      <button
        onClick={() => signIn('google', { callbackUrl: '/dashboard' })}
        className="w-full mb-4 py-3 border dark:border-slate-600 rounded-lg font-semibold hover:bg-gray-50 dark:hover:bg-slate-800"
      >
        Entrar com Google
      </button>

      <div className="text-center text-sm text-gray-500 my-4">ou</div>

      <form onSubmit={handleCredentialsLogin} className="space-y-4">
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
          {loading ? 'Entrando...' : 'Entrar com email'}
        </button>
      </form>

      <p className="text-center text-sm text-gray-500 mt-6">
        Não tem conta?{' '}
        <Link href="/auth/signup" className="text-purple-600 font-semibold">
          Cadastre-se
        </Link>
      </p>
    </div>
  )
}
