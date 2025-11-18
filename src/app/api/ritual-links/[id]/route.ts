import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { KnowledgeRitualLinkSchema } from '@/lib/types'

// GET /api/ritual-links/[id] - Get a specific ritual link
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const link = await prisma.knowledgeRitualLink.findUnique({
      where: { id: params.id },
      include: {
        knowledgeItem: true,
      },
    })

    if (!link) {
      return NextResponse.json(
        { error: 'Ritual link not found' },
        { status: 404 }
      )
    }

    return NextResponse.json(link)
  } catch (error) {
    console.error('Error fetching ritual link:', error)
    return NextResponse.json(
      { error: 'Failed to fetch ritual link' },
      { status: 500 }
    )
  }
}

// PUT /api/ritual-links/[id] - Update a ritual link
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    const validatedData = KnowledgeRitualLinkSchema.parse(body)

    const link = await prisma.knowledgeRitualLink.update({
      where: { id: params.id },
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

    return NextResponse.json(link)
  } catch (error: any) {
    console.error('Error updating ritual link:', error)
    if (error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Validation failed', details: error.errors },
        { status: 400 }
      )
    }
    if (error.code === 'P2025') {
      return NextResponse.json(
        { error: 'Ritual link not found' },
        { status: 404 }
      )
    }
    return NextResponse.json(
      { error: 'Failed to update ritual link' },
      { status: 500 }
    )
  }
}

// DELETE /api/ritual-links/[id] - Delete a ritual link
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await prisma.knowledgeRitualLink.delete({
      where: { id: params.id },
    })

    return NextResponse.json({ success: true })
  } catch (error: any) {
    console.error('Error deleting ritual link:', error)
    if (error.code === 'P2025') {
      return NextResponse.json(
        { error: 'Ritual link not found' },
        { status: 404 }
      )
    }
    return NextResponse.json(
      { error: 'Failed to delete ritual link' },
      { status: 500 }
    )
  }
}
