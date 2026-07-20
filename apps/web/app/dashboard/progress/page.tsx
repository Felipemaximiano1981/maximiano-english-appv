import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db'

export default async function ProgressPage() {
  const session = await getServerSession(authOptions)
  if (!session?.user?.email) redirect('/auth/login')

  let completedCount = 0
  try {
    const user = await prisma.user.findUnique({ where: { email: session.user.email } })
    if (user) {
      completedCount = await prisma.booking.count({
        where: { userId: user.id, status: 'COMPLETED' },
      })
    }
  } catch {
    // banco não configurado ainda
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold mb-6">Meu progresso</h1>
      <div className="p-6 border dark:border-slate-700 rounded-lg">
        <p className="text-4xl font-bold text-purple-600">{completedCount}</p>
        <p className="text-gray-600 dark:text-gray-400">aulas concluídas</p>
      </div>
    </div>
  )
}
