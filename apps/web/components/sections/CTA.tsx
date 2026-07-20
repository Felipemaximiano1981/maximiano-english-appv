import Link from 'next/link'

export default function CTA() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-purple-600">
      <div className="max-w-4xl mx-auto text-center text-white">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
          Pronto para começar a falar inglês?
        </h2>
        <p className="text-purple-100 mb-8">
          Cadastre-se gratuitamente ou mande uma mensagem no WhatsApp para agendar sua
          primeira aula.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/auth/signup"
            className="px-8 py-4 bg-white text-purple-600 rounded-lg font-semibold hover:bg-gray-100 transition"
          >
            Criar conta grátis
          </Link>
          <Link
            href="/pricing"
            className="px-8 py-4 border-2 border-white text-white rounded-lg font-semibold hover:bg-purple-700 transition"
          >
            Ver planos
          </Link>
        </div>
      </div>
    </section>
  )
}
