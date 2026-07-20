import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db'

export default async function DashboardPage() {
  const session = await getServerSession(authOptions)
  if (!session?.user?.email) redirect('/auth/login')

  let upcomingBookings: Awaited<ReturnType<typeof prisma.booking.findMany>> = []
  try {
    const user = await prisma.user.findUnique({ where: { email: session.user.email } })
    if (user) {
      upcomingBookings = await prisma.booking.findMany({
        where: { userId: user.id, status: 'CONFIRMED', scheduledFor: { gte: new Date() } },
        orderBy: { scheduledFor: 'asc' },
        take: 5,
      })
    }
  } catch {
    // banco não configurado ainda
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold mb-2">Olá, {session.user.name}</h1>
      <p className="text-gray-600 dark:text-gray-400 mb-8">
        Plano atual: <strong>{(session.user as any).plan || 'FREE'}</strong>
      </p>

      <div className="grid sm:grid-cols-3 gap-4 mb-10">
        <Link
          href="/dashboard/courses"
          className="p-6 border dark:border-slate-700 rounded-lg hover:shadow-lg"
        >
          <h3 className="font-semibold mb-1">Meus cursos</h3>
          <p className="text-sm text-gray-500">Continue de onde parou</p>
        </Link>
        <Link
          href="/dashboard/progress"
          className="p-6 border dark:border-slate-700 rounded-lg hover:shadow-lg"
        >
          <h3 className="font-semibold mb-1">Meu progresso</h3>
          <p className="text-sm text-gray-500">Acompanhe sua evolução</p>
        </Link>
        <Link
          href="/dashboard/settings"
          className="p-6 border dark:border-slate-700 rounded-lg hover:shadow-lg"
        >
          <h3 className="font-semibold mb-1">Configurações</h3>
          <p className="text-sm text-gray-500">Dados da conta</p>
        </Link>
      </div>

      <h2 className="text-xl font-semibold mb-4">Próximas aulas agendadas</h2>
      {upcomingBookings.length === 0 ? (
        <p className="text-gray-500 text-sm">
          Nenhuma aula agendada ainda. Marque pelo WhatsApp ou pela página de cursos.
        </p>
      ) : (
        <ul className="space-y-2">
          {upcomingBookings.map((b) => (
            <li
              key={b.id}
              className="p-4 border dark:border-slate-700 rounded-lg flex justify-between text-sm"
            >
              <span>{new Date(b.scheduledFor).toLocaleString('pt-BR')}</span>
              <span className="text-gray-500">
                via {b.source === 'WHATSAPP' ? 'WhatsApp' : 'Site'}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
