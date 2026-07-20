import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET() {
  const courses = await prisma.course.findMany({
    include: { lessons: true },
    orderBy: { createdAt: 'asc' },
  })
  return NextResponse.json(courses)
}
