import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const ids = searchParams.getAll('id')

    if (ids.length < 2) {
      return NextResponse.json(
        { error: 'Provide at least 2 college IDs using ?id=X&id=Y' },
        { status: 400 }
      )
    }
    if (ids.length > 3) {
      return NextResponse.json(
        { error: 'Cannot compare more than 3 colleges at once' },
        { status: 400 }
      )
    }

    const colleges = await prisma.college.findMany({
      where: { id: { in: ids } },
      include: {
        courses: true,
        placements: { orderBy: { year: 'desc' }, take: 1 },
        reviews: true
      }
    })

    if (colleges.length !== ids.length) {
      const foundIds = colleges.map((c: { id: any }) => c.id)
      const missing = ids.filter(id => !foundIds.includes(id))
      return NextResponse.json(
        { error: 'Some colleges not found', missing },
        { status: 404 }
      )
    }

    const comparison = colleges.map((c: { id: any; name: any; location: any; type: any; established: any; fees: any; rating: any; courses: string | any[]; placements: any[]; reviews: any[] }) => ({
      id: c.id,
      name: c.name,
      location: c.location,
      type: c.type,
      established: c.established,
      fees: c.fees,
      rating: c.rating,
      totalCourses: c.courses.length,
      latestPlacement: c.placements[0] || null,
      avgReviewRating: c.reviews.length
        ? parseFloat((c.reviews.reduce((s: any, r: { rating: any }) => s + r.rating, 0) / c.reviews.length).toFixed(2))
        : null,
      totalReviews: c.reviews.length
    }))

    return NextResponse.json({ comparison, count: comparison.length })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Comparison failed' }, { status: 500 })
  }
}