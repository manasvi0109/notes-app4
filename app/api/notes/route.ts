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

// GET /api/notes - List all notes
export async function GET() {
  try {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 300))

    return NextResponse.json({
      success: true,
      data: notes.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()),
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to fetch notes" }, { status: 500 })
  }
}

// POST /api/notes - Create a new note
export async function POST(request: NextRequest) {
  try {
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

    // Create new note
    const newNote = {
      id: Date.now().toString(),
      title: title.trim(),
      content: content.trim(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    notes.push(newNote)

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    return NextResponse.json(
      {
        success: true,
        data: newNote,
      },
      { status: 201 },
    )
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to create note" }, { status: 500 })
  }
}
