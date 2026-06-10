import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    if (!params.id) {
      return NextResponse.json({ error: 'College ID is required' }, { status: 400 })
    }

    const college = await prisma.college.findUnique({
      where: { id: params.id },
      include: {
        courses: true,
        placements: { orderBy: { year: 'desc' } },
        reviews: { orderBy: { createdAt: 'desc' } }
      }
    })

    if (!college) {
      return NextResponse.json({ error: 'College not found' }, { status: 404 })
    }

    return NextResponse.json({ college })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Failed to fetch college details' }, { status: 500 })
  }
}