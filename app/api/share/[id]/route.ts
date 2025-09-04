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

// GET /api/share/[id] - Get a shared note (read-only)
export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    const note = notes.find((n) => n.id === id)

    if (!note) {
      return NextResponse.json({ success: false, error: "Shared note not found" }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      data: note,
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to fetch shared note" }, { status: 500 })
  }
}
