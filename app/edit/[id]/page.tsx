"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { ArrowLeftIcon, SaveIcon, LoaderIcon } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { notesApi, type Note, ApiError } from "@/lib/api"

export default function EditNotePage() {
  const [note, setNote] = useState<Note | null>(null)
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isFetching, setIsFetching] = useState(true)
  const router = useRouter()
  const params = useParams()
  const { toast } = useToast()
  const noteId = params.id as string

  // Fetch note data on component mount
  useEffect(() => {
    const fetchNote = async () => {
      try {
        const fetchedNote = await notesApi.getNote(noteId)
        setNote(fetchedNote)
        setTitle(fetchedNote.title)
        setContent(fetchedNote.content)
      } catch (error) {
        console.error("Error fetching note:", error)
        toast({
          title: "Error",
          description: error instanceof ApiError ? error.message : "Failed to load note. Please try again.",
          variant: "destructive",
        })
        router.push("/")
      } finally {
        setIsFetching(false)
      }
    }

    if (noteId) {
      fetchNote()
    }
  }, [noteId, router, toast])

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!title.trim()) {
      toast({
        title: "Validation Error",
        description: "Please enter a title for your note.",
        variant: "destructive",
      })
      return
    }

    if (!content.trim()) {
      toast({
        title: "Validation Error",
        description: "Please enter some content for your note.",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)

    try {
      await notesApi.updateNote(noteId, {
        title: title.trim(),
        content: content.trim(),
      })

      toast({
        title: "Note updated",
        description: "Your note has been successfully updated.",
      })

      router.push("/")
    } catch (error) {
      console.error("Error updating note:", error)
      toast({
        title: "Error",
        description: error instanceof ApiError ? error.message : "Failed to update note. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleCancel = () => {
    if (note && (title !== note.title || content !== note.content)) {
      const confirmLeave = window.confirm("You have unsaved changes. Are you sure you want to leave?")
      if (!confirmLeave) return
    }
    router.push("/")
  }

  if (isFetching) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="flex justify-center items-center min-h-[400px]">
          <div className="flex items-center space-x-2 text-muted-foreground">
            <LoaderIcon className="h-5 w-5 animate-spin" />
            <span>Loading note...</span>
          </div>
        </div>
      </div>
    )
  }

  if (!note) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="text-center py-12">
          <h3 className="text-xl font-semibold text-foreground mb-2">Note not found</h3>
          <p className="text-muted-foreground mb-6">The note you're looking for doesn't exist or has been deleted.</p>
          <Button asChild>
            <Link href="/">
              <ArrowLeftIcon className="h-4 w-4 mr-2" />
              Back to Notes
            </Link>
          </Button>
        </div>
      </div>
    )
  }

  const hasChanges = title !== note.title || content !== note.content

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Button variant="outline" onClick={handleCancel} disabled={isLoading}>
          <ArrowLeftIcon className="h-4 w-4 mr-2" />
          Back to Notes
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-foreground">Edit Note</h1>
          <p className="text-muted-foreground">
            Last updated:{" "}
            {new Date(note.updatedAt).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>
        </div>
      </div>

      {/* Form */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            Note Details
            {hasChanges && <span className="text-sm font-normal text-muted-foreground">• Unsaved changes</span>}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSave} className="space-y-6">
            {/* Title Field */}
            <div className="space-y-2">
              <Label htmlFor="title" className="text-sm font-medium">
                Title *
              </Label>
              <Input
                id="title"
                placeholder="Enter note title..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                disabled={isLoading}
                className="text-lg"
                maxLength={100}
              />
              <p className="text-xs text-muted-foreground">{title.length}/100 characters</p>
            </div>

            {/* Content Field */}
            <div className="space-y-2">
              <Label htmlFor="content" className="text-sm font-medium">
                Content *
              </Label>
              <Textarea
                id="content"
                placeholder="Write your note content here..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                disabled={isLoading}
                className="min-h-[300px] resize-y"
                maxLength={5000}
              />
              <p className="text-xs text-muted-foreground">{content.length}/5000 characters</p>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-3 pt-4 border-t border-border">
              <Button type="button" variant="outline" onClick={handleCancel} disabled={isLoading}>
                Cancel
              </Button>
              <Button type="submit" disabled={isLoading || !title.trim() || !content.trim() || !hasChanges}>
                {isLoading ? (
                  <>
                    <LoaderIcon className="h-4 w-4 mr-2 animate-spin" />
                    Updating...
                  </>
                ) : (
                  <>
                    <SaveIcon className="h-4 w-4 mr-2" />
                    Update Note
                  </>
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
