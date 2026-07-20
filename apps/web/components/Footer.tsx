import Link from 'next/link'

export default function Footer() {
  return (
    <footer id="sobre" className="border-t dark:border-slate-700 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid sm:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">ME</span>
            </div>
            <span className="font-bold text-xl">Maximiano</span>
          </div>
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            Aprenda inglês com professores nativos e certificação reconhecida.
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Navegação</h4>
          <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
            <li><Link href="/courses">Cursos</Link></li>
            <li><Link href="/pricing">Preços</Link></li>
            <li><Link href="/dashboard">Dashboard</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Contato</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            contato@maximianoenglishschool.com
          </p>
        </div>
      </div>

      <div className="border-t dark:border-slate-700 py-6 text-center text-sm text-gray-500 dark:text-gray-400">
        © {new Date().getFullYear()} Maximiano English School. Todos os direitos reservados.
      </div>
    </footer>
  )
}
