import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import { authOptions } from '@/lib/auth'

export default async function SettingsPage() {
  const session = await getServerSession(authOptions)
  if (!session?.user) redirect('/auth/login')

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold mb-6">Configurações da conta</h1>
      <div className="space-y-4">
        <div>
          <label className="block text-sm text-gray-500 mb-1">Nome</label>
          <p className="p-3 border dark:border-slate-700 rounded-lg">{session.user.name}</p>
        </div>
        <div>
          <label className="block text-sm text-gray-500 mb-1">Email</label>
          <p className="p-3 border dark:border-slate-700 rounded-lg">{session.user.email}</p>
        </div>
        <div>
          <label className="block text-sm text-gray-500 mb-1">Plano</label>
          <p className="p-3 border dark:border-slate-700 rounded-lg">
            {(session.user as any).plan || 'FREE'}
          </p>
        </div>
      </div>
    </div>
  )
}
