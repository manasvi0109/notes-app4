import { type NextRequest, NextResponse } from "next/server"

// Mock database - in a real app, this would be a proper database
const notes = [
  {
    id: "1",
    title: "Welcome to Notes App",
    content:
      "This is your first note! You can create, edit, delete, and share notes easily with this modern interface.",
    createdAt: "2024-01-15T10:30:00Z",
    updatedAt: "2024-01-15T10:30:00Z",
  },
  {
    id: "2",
    title: "Meeting Notes - Q1 Planning",
    content:
      "Discussed quarterly goals, budget allocation, and team objectives. Key action items: finalize budget by end of month, schedule team meetings.",
    createdAt: "2024-01-14T14:20:00Z",
    updatedAt: "2024-01-14T16:45:00Z",
  },
  {
    id: "3",
    title: "Recipe Ideas",
    content:
      "Pasta with garlic and olive oil, grilled chicken with herbs, vegetarian stir-fry with seasonal vegetables.",
    createdAt: "2024-01-13T09:15:00Z",
    updatedAt: "2024-01-13T09:15:00Z",
  },
]

// GET /api/notes/[id] - Get a specific note
export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 300))

    const note = notes.find((n) => n.id === id)

    if (!note) {
      return NextResponse.json({ success: false, error: "Note not found" }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      data: note,
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to fetch note" }, { status: 500 })
  }
}

// PUT /api/notes/[id] - Update a specific note
export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params
    const body = await request.json()
    const { title, content } = body

    // Validation
    if (!title || !content) {
      return NextResponse.json({ success: false, error: "Title and content are required" }, { status: 400 })
    }

    if (title.length > 100) {
      return NextResponse.json({ success: false, error: "Title must be 100 characters or less" }, { status: 400 })
    }

    if (content.length > 5000) {
      return NextResponse.json({ success: false, error: "Content must be 5000 characters or less" }, { status: 400 })
    }

    const noteIndex = notes.findIndex((n) => n.id === id)

    if (noteIndex === -1) {
      return NextResponse.json({ success: false, error: "Note not found" }, { status: 404 })
    }

    // Update note
    notes[noteIndex] = {
      ...notes[noteIndex],
      title: title.trim(),
      content: content.trim(),
      updatedAt: new Date().toISOString(),
    }

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    return NextResponse.json({
      success: true,
      data: notes[noteIndex],
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to update note" }, { status: 500 })
  }
}

// DELETE /api/notes/[id] - Delete a specific note
export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params

    const noteIndex = notes.findIndex((n) => n.id === id)

    if (noteIndex === -1) {
      return NextResponse.json({ success: false, error: "Note not found" }, { status: 404 })
    }

    // Remove note
    const deletedNote = notes.splice(noteIndex, 1)[0]

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 300))

    return NextResponse.json({
      success: true,
      data: deletedNote,
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to delete note" }, { status: 500 })
  }
}
