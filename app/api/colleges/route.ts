import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)

    const search    = searchParams.get('search') || ''
    const state     = searchParams.get('state') || ''
    const type      = searchParams.get('type') || ''
    const minFees   = parseFloat(searchParams.get('minFees') || '0')
    const maxFees   = parseFloat(searchParams.get('maxFees') || '9999999')
    const minRating = parseFloat(searchParams.get('minRating') || '0')
    const sortBy    = searchParams.get('sortBy') || 'rating'
    const order     = searchParams.get('order') || 'desc'
    const page      = Math.max(1, parseInt(searchParams.get('page') || '1'))
    const limit     = Math.min(50, parseInt(searchParams.get('limit') || '10'))

    const validSortFields = ['rating', 'fees', 'name', 'established', 'createdAt']
    const sortField = validSortFields.includes(sortBy) ? sortBy : 'rating'

    const where: any = {
      AND: [
        search ? {
          OR: [
            { name: { contains: search, mode: 'insensitive' } },
            { city: { contains: search, mode: 'insensitive' } },
            { state: { contains: search, mode: 'insensitive' } },
            { description: { contains: search, mode: 'insensitive' } },
          ]
        } : {},
        state ? { state: { contains: state, mode: 'insensitive' } } : {},
        type  ? { type } : {},
        { fees: { gte: minFees, lte: maxFees } },
        { rating: { gte: minRating } },
      ]
    }

    const [colleges, total] = await Promise.all([
      prisma.college.findMany({
        where,
        select: {
          id: true, name: true, location: true,
          city: true, state: true, fees: true,
          rating: true, type: true, established: true,
          placements: {
            select: { avgPackage: true, placementRate: true },
            orderBy: { year: 'desc' },
            take: 1
          }
        },
        orderBy: { [sortField]: order as 'asc' | 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.college.count({ where })
    ])

    return NextResponse.json({
      colleges,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
        hasNext: page * limit < total,
        hasPrev: page > 1
      }
    })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Failed to fetch colleges' }, { status: 500 })
  }
}