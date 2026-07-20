import Link from 'next/link'
import { prisma } from '@/lib/db'

export default async function CourseDetailPage({
  params,
}: {
  params: { id: string }
}) {
  let course = null
  try {
    course = await prisma.course.findUnique({
      where: { id: params.id },
      include: { lessons: { orderBy: { order: 'asc' } } },
    })
  } catch {
    // Banco não configurado ainda
  }

  if (!course) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">Curso não encontrado</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Este curso ainda não está disponível no banco de dados, ou o `DATABASE_URL` não
          foi configurado.
        </p>
        <Link href="/courses" className="text-purple-600 font-semibold">
          Voltar para os cursos
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <p className="text-purple-600 font-semibold mb-2">Nível {course.level}</p>
      <h1 className="text-3xl font-bold mb-4">{course.title}</h1>
      <p className="text-gray-600 dark:text-gray-400 mb-8">{course.description}</p>

      <h2 className="text-xl font-semibold mb-4">Aulas</h2>
      <ol className="space-y-2">
        {course.lessons.map((lesson) => (
          <li
            key={lesson.id}
            className="p-3 border dark:border-slate-700 rounded-lg flex justify-between"
          >
            <span>{lesson.title}</span>
            <span className="text-gray-500 text-sm">#{lesson.order}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
