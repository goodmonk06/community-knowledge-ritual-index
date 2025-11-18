import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { KnowledgeItemSchema } from '@/lib/types'

// GET /api/knowledge - List all knowledge items
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const communityId = searchParams.get('communityId')
    const tag = searchParams.get('tag')

    const where: any = {}
    if (communityId) {
      where.communityId = communityId
    }
    if (tag) {
      where.tagsJson = {
        array_contains: tag
      }
    }

    const items = await prisma.knowledgeItem.findMany({
      where,
      include: {
        ritualLinks: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    return NextResponse.json(items)
  } catch (error) {
    console.error('Error fetching knowledge items:', error)
    return NextResponse.json(
      { error: 'Failed to fetch knowledge items' },
      { status: 500 }
    )
  }
}

// POST /api/knowledge - Create a new knowledge item
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = KnowledgeItemSchema.parse(body)

    const item = await prisma.knowledgeItem.create({
      data: {
        communityId: validatedData.communityId,
        title: validatedData.title,
        summaryMarkdown: validatedData.summaryMarkdown,
        contentRefJson: validatedData.contentRefJson,
        tagsJson: validatedData.tagsJson,
      },
      include: {
        ritualLinks: true,
      },
    })

    return NextResponse.json(item, { status: 201 })
  } catch (error: any) {
    console.error('Error creating knowledge item:', error)
    if (error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Validation failed', details: error.errors },
        { status: 400 }
      )
    }
    return NextResponse.json(
      { error: 'Failed to create knowledge item' },
      { status: 500 }
    )
  }
}
