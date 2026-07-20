import Link from 'next/link'
import { FiArrowRight } from 'react-icons/fi'

export default function Hero() {
  return (
    <section className="min-h-[80vh] flex items-center justify-center bg-gradient-to-br from-purple-50 to-blue-50 dark:from-slate-900 dark:to-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-8">
          <div className="inline-block">
            <span className="inline-block px-4 py-2 bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-400 rounded-full text-sm font-semibold">
              Aprenda inglês de forma natural
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight">
            Fale inglês com
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              {' '}confiança
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Aprenda com professores nativos, aulas ao vivo semanais e certificação
            reconhecida. Agende sua aula até pelo WhatsApp.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link
              href="/auth/signup"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition font-semibold"
            >
              Comece gratuitamente
              <FiArrowRight />
            </Link>
            <Link
              href="/courses"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white rounded-lg hover:bg-gray-50 dark:hover:bg-slate-800 transition font-semibold"
            >
              Ver cursos
            </Link>
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-8 pt-8 border-t dark:border-slate-700">
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-purple-600">10k+</p>
              <p className="text-gray-600 dark:text-gray-400">Alunos ativos</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-purple-600">50+</p>
              <p className="text-gray-600 dark:text-gray-400">Cursos disponíveis</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-purple-600">4.9★</p>
              <p className="text-gray-600 dark:text-gray-400">Avaliação média</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
