import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { KnowledgeRitualLinkSchema } from '@/lib/types'

// GET /api/ritual-links - List all ritual links
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const knowledgeItemId = searchParams.get('knowledgeItemId')
    const relationshipType = searchParams.get('relationshipType')

    const where: any = {}
    if (knowledgeItemId) {
      where.knowledgeItemId = knowledgeItemId
    }
    if (relationshipType) {
      where.relationshipType = relationshipType
    }

    const links = await prisma.knowledgeRitualLink.findMany({
      where,
      include: {
        knowledgeItem: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    return NextResponse.json(links)
  } catch (error) {
    console.error('Error fetching ritual links:', error)
    return NextResponse.json(
      { error: 'Failed to fetch ritual links' },
      { status: 500 }
    )
  }
}

// POST /api/ritual-links - Create a new ritual link
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = KnowledgeRitualLinkSchema.parse(body)

    const link = await prisma.knowledgeRitualLink.create({
      data: {
        knowledgeItemId: validatedData.knowledgeItemId,
        ritualRefJson: validatedData.ritualRefJson,
        relationshipType: validatedData.relationshipType,
        notesMarkdown: validatedData.notesMarkdown,
      },
      include: {
        knowledgeItem: true,
      },
    })

    return NextResponse.json(link, { status: 201 })
  } catch (error: any) {
    console.error('Error creating ritual link:', error)
    if (error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Validation failed', details: error.errors },
        { status: 400 }
      )
    }
    return NextResponse.json(
      { error: 'Failed to create ritual link' },
      { status: 500 }
    )
  }
}
