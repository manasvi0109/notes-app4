"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { CopyIcon, CheckIcon, ExternalLinkIcon } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface ShareModalProps {
  isOpen: boolean
  onClose: () => void
  noteId: string
  noteTitle: string
}

export function ShareModal({ isOpen, onClose, noteId, noteTitle }: ShareModalProps) {
  const [copied, setCopied] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)
  const { toast } = useToast()

  // Generate share link
  const shareLink = `${typeof window !== "undefined" ? window.location.origin : ""}/share/${noteId}`

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareLink)
      setCopied(true)
      toast({
        title: "Link copied",
        description: "Share link has been copied to your clipboard.",
      })

      // Reset copied state after 2 seconds
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to copy link. Please try again.",
        variant: "destructive",
      })
    }
  }

  const handleGenerateShareLink = async () => {
    setIsGenerating(true)
    try {
      // TODO: Replace with actual API call to backend
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001"

      // Simulate API call to generate/activate share link
      await new Promise((resolve) => setTimeout(resolve, 1000))

      toast({
        title: "Share link ready",
        description: "Your note is now publicly accessible via the share link.",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to generate share link. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsGenerating(false)
    }
  }

  const handleOpenInNewTab = () => {
    window.open(shareLink, "_blank")
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Share Note</DialogTitle>
          <DialogDescription>
            Share "{noteTitle}" with others. Anyone with this link can view the note.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="share-link">Share Link</Label>
            <div className="flex space-x-2">
              <Input id="share-link" value={shareLink} readOnly className="flex-1" />
              <Button type="button" variant="outline" size="icon" onClick={handleCopyLink} disabled={isGenerating}>
                {copied ? <CheckIcon className="h-4 w-4 text-green-600" /> : <CopyIcon className="h-4 w-4" />}
              </Button>
            </div>
          </div>

          <div className="flex space-x-2">
            <Button
              variant="outline"
              onClick={handleOpenInNewTab}
              className="flex-1 bg-transparent"
              disabled={isGenerating}
            >
              <ExternalLinkIcon className="h-4 w-4 mr-2" />
              Preview
            </Button>
            <Button onClick={handleCopyLink} className="flex-1" disabled={isGenerating}>
              {copied ? (
                <>
                  <CheckIcon className="h-4 w-4 mr-2" />
                  Copied!
                </>
              ) : (
                <>
                  <CopyIcon className="h-4 w-4 mr-2" />
                  Copy Link
                </>
              )}
            </Button>
          </div>

          <div className="text-xs text-muted-foreground bg-muted p-3 rounded-md">
            <strong>Note:</strong> This link allows read-only access to your note. Recipients cannot edit or delete the
            content.
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
