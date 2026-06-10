import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { verifyToken, getTokenFromHeader } from '@/lib/auth'

function getAuth(req: NextRequest) {
  const token = getTokenFromHeader(req)
  return token ? verifyToken(token) : null
}

export async function GET(req: NextRequest) {
  const payload = getAuth(req)
  if (!payload) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const saved = await prisma.savedCollege.findMany({
      where: { userId: payload.userId },
      include: {
        college: {
          select: {
            id: true, name: true, location: true,
            fees: true, rating: true, type: true
          }
        }
      },
      orderBy: { id: 'desc' }
    })
    return NextResponse.json({ saved: saved.map((s: { college: any }) => s.college), count: saved.length })
  } catch (err) {
    return NextResponse.json({ error: 'Failed to fetch saved colleges' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  const payload = getAuth(req)
  if (!payload) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const body = await req.json()
    const { collegeId } = body

    if (!collegeId) {
      return NextResponse.json({ error: 'collegeId is required' }, { status: 400 })
    }

    const college = await prisma.college.findUnique({ where: { id: collegeId } })
    if (!college) {
      return NextResponse.json({ error: 'College not found' }, { status: 404 })
    }

    await prisma.savedCollege.upsert({
      where: { userId_collegeId: { userId: payload.userId, collegeId } },
      create: { userId: payload.userId, collegeId },
      update: {}
    })

    return NextResponse.json({ message: 'College saved successfully' }, { status: 201 })
  } catch (err) {
    return NextResponse.json({ error: 'Failed to save college' }, { status: 500 })
  }
}

export async function DELETE(req: NextRequest) {
  const payload = getAuth(req)
  if (!payload) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const { collegeId } = await req.json()

    if (!collegeId) {
      return NextResponse.json({ error: 'collegeId is required' }, { status: 400 })
    }

    await prisma.savedCollege.delete({
      where: { userId_collegeId: { userId: payload.userId, collegeId } }
    })

    return NextResponse.json({ message: 'College removed from saved list' })
  } catch (err) {
    return NextResponse.json({ error: 'Failed to remove saved college' }, { status: 500 })
  }
}