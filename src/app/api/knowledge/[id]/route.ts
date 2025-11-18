import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { KnowledgeItemSchema } from '@/lib/types'

// GET /api/knowledge/[id] - Get a specific knowledge item
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const item = await prisma.knowledgeItem.findUnique({
      where: { id: params.id },
      include: {
        ritualLinks: true,
      },
    })

    if (!item) {
      return NextResponse.json(
        { error: 'Knowledge item not found' },
        { status: 404 }
      )
    }

    return NextResponse.json(item)
  } catch (error) {
    console.error('Error fetching knowledge item:', error)
    return NextResponse.json(
      { error: 'Failed to fetch knowledge item' },
      { status: 500 }
    )
  }
}

// PUT /api/knowledge/[id] - Update a knowledge item
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    const validatedData = KnowledgeItemSchema.parse(body)

    const item = await prisma.knowledgeItem.update({
      where: { id: params.id },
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

    return NextResponse.json(item)
  } catch (error: any) {
    console.error('Error updating knowledge item:', error)
    if (error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Validation failed', details: error.errors },
        { status: 400 }
      )
    }
    if (error.code === 'P2025') {
      return NextResponse.json(
        { error: 'Knowledge item not found' },
        { status: 404 }
      )
    }
    return NextResponse.json(
      { error: 'Failed to update knowledge item' },
      { status: 500 }
    )
  }
}

// DELETE /api/knowledge/[id] - Delete a knowledge item
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await prisma.knowledgeItem.delete({
      where: { id: params.id },
    })

    return NextResponse.json({ success: true })
  } catch (error: any) {
    console.error('Error deleting knowledge item:', error)
    if (error.code === 'P2025') {
      return NextResponse.json(
        { error: 'Knowledge item not found' },
        { status: 404 }
      )
    }
    return NextResponse.json(
      { error: 'Failed to delete knowledge item' },
      { status: 500 }
    )
  }
}
