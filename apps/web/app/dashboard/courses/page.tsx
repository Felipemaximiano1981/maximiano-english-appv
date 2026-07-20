import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import { authOptions } from '@/lib/auth'
import CoursesCatalog from '@/components/sections/CoursesCatalog'

export default async function DashboardCoursesPage() {
  const session = await getServerSession(authOptions)
  if (!session) redirect('/auth/login')

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold mb-6">Meus cursos</h1>
      <CoursesCatalog />
    </div>
  )
}
