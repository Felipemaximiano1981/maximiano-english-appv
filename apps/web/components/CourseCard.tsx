import Link from 'next/link'
import { FiArrowRight } from 'react-icons/fi'

export interface CourseCardData {
  id: string
  title: string
  description: string
  level: string
  lessons: number
  image?: string
}

export default function CourseCard({ course }: { course: CourseCardData }) {
  return (
    <div className="p-6 border dark:border-slate-700 rounded-lg hover:shadow-lg transition bg-white dark:bg-slate-800">
      <div className="text-4xl mb-4">{course.image || '📘'}</div>
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
        {course.title}
      </h3>
      <p className="text-gray-600 dark:text-gray-400 mb-4">{course.description}</p>
      <div className="flex justify-between items-center mb-6">
        <span className="text-sm font-semibold text-purple-600">
          Nível: {course.level}
        </span>
        <span className="text-sm text-gray-500 dark:text-gray-400">
          {course.lessons} aulas
        </span>
      </div>
      <Link
        href={`/courses/${course.id}`}
        className="inline-flex items-center gap-2 text-purple-600 hover:text-purple-700 font-semibold"
      >
        Ver curso
        <FiArrowRight />
      </Link>
    </div>
  )
}
