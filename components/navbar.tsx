"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { PlusIcon, FileTextIcon, LogOutIcon } from "lucide-react"

export function Navbar() {
  const handleLogout = () => {
    // TODO: Implement logout functionality
    console.log("Logout clicked")
  }

  return (
    <nav className="bg-card border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Brand */}
          <Link href="/" className="flex items-center space-x-2">
            <FileTextIcon className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold text-foreground">Notes App</span>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center space-x-4">
            <Button variant="ghost" asChild>
              <Link href="/" className="flex items-center space-x-2">
                <FileTextIcon className="h-4 w-4" />
                <span>All Notes</span>
              </Link>
            </Button>

            <Button variant="default" asChild>
              <Link href="/create" className="flex items-center space-x-2">
                <PlusIcon className="h-4 w-4" />
                <span>Create Note</span>
              </Link>
            </Button>

            <Button variant="outline" onClick={handleLogout}>
              <LogOutIcon className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
