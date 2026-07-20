import { FiUsers, FiCalendar, FiAward, FiMessageCircle } from 'react-icons/fi'

const features = [
  {
    icon: FiUsers,
    title: 'Professores nativos',
    description: 'Aprenda pronúncia e cultura direto com quem vive o idioma.',
  },
  {
    icon: FiCalendar,
    title: 'Agende pelo WhatsApp',
    description: 'Marque, remarque ou cancele aulas conversando com nosso assistente.',
  },
  {
    icon: FiAward,
    title: 'Certificação reconhecida',
    description: 'Conclua os níveis e receba um certificado válido.',
  },
  {
    icon: FiMessageCircle,
    title: 'Suporte contínuo',
    description: 'Tire dúvidas com a equipe pedagógica a qualquer momento.',
  },
]

export default function Features() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((feature) => (
          <div key={feature.title} className="text-center">
            <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center">
              <feature.icon className="text-purple-600 dark:text-purple-400" size={24} />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
              {feature.title}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
