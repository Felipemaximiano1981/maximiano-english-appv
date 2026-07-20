import CourseCard, { CourseCardData } from '@/components/CourseCard'
import { prisma } from '@/lib/db'

const fallbackCourses: CourseCardData[] = [
  {
    id: 'basico',
    title: 'Inglês Básico',
    description: 'Aprenda os fundamentos do inglês do zero',
    level: 'A1-A2',
    lessons: 25,
    image: '🎯',
  },
  {
    id: 'intermediario',
    title: 'Inglês Intermediário',
    description: 'Aprimore suas habilidades de comunicação',
    level: 'B1-B2',
    lessons: 35,
    image: '📚',
  },
  {
    id: 'avancado',
    title: 'Inglês Avançado',
    description: 'Domine o inglês em contextos profissionais',
    level: 'C1-C2',
    lessons: 40,
    image: '🏆',
  },
]

async function getCourses(): Promise<CourseCardData[]> {
  try {
    const courses = await prisma.course.findMany({
      include: { _count: { select: { lessons: true } } },
      take: 6,
    })

    if (courses.length === 0) return fallbackCourses

    return courses.map((c) => ({
      id: c.id,
      title: c.title,
      description: c.description,
      level: c.level,
      lessons: c._count.lessons,
    }))
  } catch {
    // Banco ainda não configurado (ex: dev local sem DATABASE_URL) — usa lista estática
    return fallbackCourses
  }
}

export default async function CoursesCatalog() {
  const courses = await getCourses()

  return (
    <section id="cursos" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-slate-800">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Cursos Disponíveis
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Escolha o curso que melhor se adequa ao seu nível e aprenda no seu próprio ritmo.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </section>
  )
}
