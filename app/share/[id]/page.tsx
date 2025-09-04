"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeftIcon, LoaderIcon, FileTextIcon } from "lucide-react"
import { notesApi, type Note, ApiError } from "@/lib/api"

export default function SharedNotePage() {
  const [note, setNote] = useState<Note | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const params = useParams()
  const noteId = params.id as string

  useEffect(() => {
    const fetchSharedNote = async () => {
      try {
        const fetchedNote = await notesApi.getSharedNote(noteId)
        setNote(fetchedNote)
      } catch (error) {
        console.error("Error fetching shared note:", error)
        setError(
          error instanceof ApiError
            ? error.message
            : "Failed to load the shared note. It may have been deleted or the link is invalid.",
        )
      } finally {
        setIsLoading(false)
      }
    }

    if (noteId) {
      fetchSharedNote()
    }
  }, [noteId])

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="flex justify-center items-center min-h-[400px]">
          <div className="flex items-center space-x-2 text-muted-foreground">
            <LoaderIcon className="h-5 w-5 animate-spin" />
            <span>Loading shared note...</span>
          </div>
        </div>
      </div>
    )
  }

  if (error || !note) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="text-center py-12">
          <FileTextIcon className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-foreground mb-2">Note not found</h3>
          <p className="text-muted-foreground mb-6">
            {error || "The shared note you're looking for doesn't exist or has been removed."}
          </p>
          <Button asChild>
            <Link href="/">
              <ArrowLeftIcon className="h-4 w-4 mr-2" />
              Go to Notes App
            </Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Button variant="outline" asChild>
          <Link href="/">
            <ArrowLeftIcon className="h-4 w-4 mr-2" />
            Go to Notes App
          </Link>
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-foreground">Shared Note</h1>
          <p className="text-muted-foreground">Read-only view</p>
        </div>
      </div>

      {/* Shared Note Content */}
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <CardTitle className="text-2xl font-bold text-card-foreground mb-3 text-balance">{note.title}</CardTitle>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Badge variant="secondary">{note.createdAt !== note.updatedAt ? "Updated" : "Created"}</Badge>
                <span>{formatDate(note.updatedAt)}</span>
              </div>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <div className="prose prose-sm max-w-none">
            <div className="whitespace-pre-wrap text-foreground leading-relaxed">{note.content}</div>
          </div>
        </CardContent>
      </Card>

      {/* Footer Info */}
      <div className="mt-8 p-4 bg-muted rounded-lg">
        <p className="text-sm text-muted-foreground text-center">
          This is a shared note from Notes App. You can view this content but cannot edit or delete it.
          <br />
          <Link href="/" className="text-primary hover:underline font-medium">
            Create your own notes
          </Link>
        </p>
      </div>
    </div>
  )
}
