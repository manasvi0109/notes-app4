"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { PlusIcon, EditIcon, TrashIcon, ShareIcon, SearchIcon, FileTextIcon } from "lucide-react"
import { Input } from "@/components/ui/input"
import { useToast } from "@/hooks/use-toast"
import { ShareModal } from "@/components/share-modal"
import { notesApi, type Note, ApiError } from "@/lib/api"

export default function HomePage() {
  const [notes, setNotes] = useState<Note[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [loading, setLoading] = useState(true)
  const [shareModalOpen, setShareModalOpen] = useState(false)
  const [selectedNoteForShare, setSelectedNoteForShare] = useState<Note | null>(null)
  const { toast } = useToast()

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const fetchedNotes = await notesApi.getAllNotes()
        setNotes(fetchedNotes)
      } catch (error) {
        console.error("Error fetching notes:", error)
        toast({
          title: "Error",
          description: "Failed to load notes. Please try again.",
          variant: "destructive",
        })
      } finally {
        setLoading(false)
      }
    }

    fetchNotes()
  }, [toast])

  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.content.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleDelete = async (noteId: string) => {
    try {
      await notesApi.deleteNote(noteId)
      setNotes(notes.filter((note) => note.id !== noteId))
      toast({
        title: "Note deleted",
        description: "Your note has been successfully deleted.",
      })
    } catch (error) {
      console.error("Error deleting note:", error)
      toast({
        title: "Error",
        description: error instanceof ApiError ? error.message : "Failed to delete note. Please try again.",
        variant: "destructive",
      })
    }
  }

  const handleShare = async (noteId: string) => {
    const note = notes.find((n) => n.id === noteId)
    if (note) {
      setSelectedNoteForShare(note)
      setShareModalOpen(true)
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const truncateContent = (content: string, maxLength = 120) => {
    return content.length > maxLength ? content.substring(0, maxLength) + "..." : content
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-center items-center min-h-[400px]">
          <div className="text-muted-foreground">Loading your notes...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">My Notes</h1>
          <p className="text-muted-foreground">
            {notes.length} {notes.length === 1 ? "note" : "notes"} total
          </p>
        </div>

        <Button asChild size="lg">
          <Link href="/create" className="flex items-center space-x-2">
            <PlusIcon className="h-5 w-5" />
            <span>Create New Note</span>
          </Link>
        </Button>
      </div>

      <div className="relative mb-8">
        <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search notes..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {filteredNotes.length === 0 ? (
        <div className="text-center py-12">
          <FileTextIcon className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-foreground mb-2">
            {searchTerm ? "No notes found" : "No notes yet"}
          </h3>
          <p className="text-muted-foreground mb-6">
            {searchTerm ? "Try adjusting your search terms" : "Create your first note to get started"}
          </p>
          {!searchTerm && (
            <Button asChild>
              <Link href="/create">
                <PlusIcon className="h-4 w-4 mr-2" />
                Create Your First Note
              </Link>
            </Button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNotes.map((note) => (
            <Card key={note.id} className="hover:shadow-lg transition-shadow duration-200 bg-card">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-semibold text-card-foreground text-balance">{note.title}</CardTitle>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Badge variant="secondary" className="text-xs">
                    {note.createdAt !== note.updatedAt ? "Updated" : "Created"}
                  </Badge>
                  <span>{formatDate(note.updatedAt)}</span>
                </div>
              </CardHeader>

              <CardContent className="pb-4">
                <p className="text-sm text-muted-foreground leading-relaxed">{truncateContent(note.content)}</p>
              </CardContent>

              <CardFooter className="flex justify-between items-center pt-4 border-t border-border">
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm" asChild>
                    <Link href={`/edit/${note.id}`}>
                      <EditIcon className="h-3 w-3 mr-1" />
                      Edit
                    </Link>
                  </Button>

                  <Button variant="outline" size="sm" onClick={() => handleShare(note.id)}>
                    <ShareIcon className="h-3 w-3 mr-1" />
                    Share
                  </Button>
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDelete(note.id)}
                  className="text-destructive hover:text-destructive-foreground hover:bg-destructive"
                >
                  <TrashIcon className="h-3 w-3 mr-1" />
                  Delete
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      {selectedNoteForShare && (
        <ShareModal
          isOpen={shareModalOpen}
          onClose={() => {
            setShareModalOpen(false)
            setSelectedNoteForShare(null)
          }}
          noteId={selectedNoteForShare.id}
          noteTitle={selectedNoteForShare.title}
        />
      )}
    </div>
  )
}
