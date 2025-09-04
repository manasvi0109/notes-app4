"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { ArrowLeftIcon, SaveIcon, LoaderIcon } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { notesApi, ApiError } from "@/lib/api"

export default function CreateNotePage() {
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const { toast } = useToast()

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
      await notesApi.createNote({
        title: title.trim(),
        content: content.trim(),
      })

      toast({
        title: "Note created",
        description: "Your note has been successfully created.",
      })

      router.push("/")
    } catch (error) {
      console.error("Error creating note:", error)
      toast({
        title: "Error",
        description: error instanceof ApiError ? error.message : "Failed to create note. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleCancel = () => {
    if (title.trim() || content.trim()) {
      const confirmLeave = window.confirm("You have unsaved changes. Are you sure you want to leave?")
      if (!confirmLeave) return
    }
    router.push("/")
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Button variant="outline" onClick={handleCancel} disabled={isLoading}>
          <ArrowLeftIcon className="h-4 w-4 mr-2" />
          Back to Notes
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-foreground">Create New Note</h1>
          <p className="text-muted-foreground">Write your thoughts and ideas</p>
        </div>
      </div>

      {/* Form */}
      <Card>
        <CardHeader>
          <CardTitle>Note Details</CardTitle>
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
              <Button type="submit" disabled={isLoading || !title.trim() || !content.trim()}>
                {isLoading ? (
                  <>
                    <LoaderIcon className="h-4 w-4 mr-2 animate-spin" />
                    Creating...
                  </>
                ) : (
                  <>
                    <SaveIcon className="h-4 w-4 mr-2" />
                    Create Note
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
