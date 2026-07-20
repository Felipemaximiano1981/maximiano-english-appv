const testimonials = [
  {
    name: 'Ana Clara',
    role: 'Aluna do Intermediário',
    quote:
      'Consegui marcar minhas aulas direto pelo WhatsApp, muito mais prático do que abrir o site toda vez.',
  },
  {
    name: 'Ricardo Souza',
    role: 'Aluno do Avançado',
    quote: 'Os professores nativos fazem toda diferença na pronúncia. Recomendo muito.',
  },
  {
    name: 'Juliana Prado',
    role: 'Aluna do Básico',
    quote: 'Comecei do zero e em poucos meses já consigo manter uma conversa simples.',
  },
]

export default function Testimonials() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            O que nossos alunos dizem
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="p-6 rounded-lg border dark:border-slate-700 bg-gray-50 dark:bg-slate-800"
            >
              <p className="text-gray-700 dark:text-gray-300 mb-4">&ldquo;{t.quote}&rdquo;</p>
              <p className="font-semibold text-gray-900 dark:text-white">{t.name}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">{t.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
