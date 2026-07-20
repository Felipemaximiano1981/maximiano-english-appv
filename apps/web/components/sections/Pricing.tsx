'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useSession } from 'next-auth/react'
import { FiCheck } from 'react-icons/fi'

const plans = [
  {
    id: 'FREE',
    name: 'Free',
    price: 'R$ 0',
    description: 'Comece sua jornada',
    features: ['2 aulas/mês', 'Acesso a básico', 'Comunidade', 'Sem certificado'],
    cta: 'Começar',
    highlighted: false,
  },
  {
    id: 'PREMIUM',
    name: 'Premium',
    price: 'R$ 29',
    period: '/mês',
    description: 'Aprenda consistentemente',
    features: [
      'Aulas ilimitadas',
      'Todos os cursos',
      'Agendamento via WhatsApp',
      'Certificado ao final',
      'Download de materiais',
    ],
    cta: 'Assinar agora',
    highlighted: true,
  },
  {
    id: 'PRO',
    name: 'Pro',
    price: 'R$ 79',
    period: '/mês',
    description: 'Fluência garantida',
    features: [
      'Tudo do Premium',
      'Aulas 1-on-1',
      'Mentoria pessoal',
      'Progresso acelerado',
      'Suporte prioritário',
    ],
    cta: 'Assinar agora',
    highlighted: false,
  },
]

export default function Pricing() {
  const { data: session } = useSession()
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null)

  async function handleSubscribe(planId: string) {
    if (planId === 'FREE') return
    if (!session) {
      window.location.href = '/auth/login'
      return
    }

    setLoadingPlan(planId)
    try {
      const res = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan: planId }),
      })
      const data = await res.json()
      if (data.url) window.location.href = data.url
    } finally {
      setLoadingPlan(null)
    }
  }

  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-slate-800">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Planos Simples e Transparentes
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Escolha o plano que melhor atende suas necessidades.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`p-8 rounded-lg transition ${
                plan.highlighted
                  ? 'bg-purple-600 text-white shadow-xl md:scale-105'
                  : 'bg-white dark:bg-slate-700 text-gray-900 dark:text-white'
              }`}
            >
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <p
                className={`text-sm mb-4 ${
                  plan.highlighted ? 'text-purple-100' : 'text-gray-600 dark:text-gray-400'
                }`}
              >
                {plan.description}
              </p>

              <div className="mb-6">
                <span className="text-4xl font-bold">{plan.price}</span>
                {plan.period && <span className="text-sm ml-2">{plan.period}</span>}
              </div>

              {plan.id === 'FREE' ? (
                <Link
                  href="/auth/signup"
                  className="block text-center w-full py-3 rounded-lg font-semibold mb-8 transition bg-purple-600 text-white hover:bg-purple-700"
                >
                  {plan.cta}
                </Link>
              ) : (
                <button
                  onClick={() => handleSubscribe(plan.id)}
                  disabled={loadingPlan === plan.id}
                  className={`w-full py-3 rounded-lg font-semibold mb-8 transition disabled:opacity-60 ${
                    plan.highlighted
                      ? 'bg-white text-purple-600 hover:bg-gray-100'
                      : 'bg-purple-600 text-white hover:bg-purple-700'
                  }`}
                >
                  {loadingPlan === plan.id ? 'Redirecionando...' : plan.cta}
                </button>
              )}

              <ul className="space-y-4">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <FiCheck className="flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
