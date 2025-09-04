// API service layer for handling all API calls

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080"

interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
}

interface Note {
  id: string
  title: string
  content: string
  createdAt: string
  updatedAt: string
  shared?: boolean
}

interface AuthRequest {
  username: string
  email?: string
  password: string
}

interface AuthResponse {
  token: string
}

class ApiError extends Error {
  constructor(
    message: string,
    public status?: number,
  ) {
    super(message)
    this.name = "ApiError"
  }
}

// Get JWT token from localStorage
function getAuthToken(): string | null {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('authToken')
  }
  return null
}

// Set JWT token in localStorage
function setAuthToken(token: string): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem('authToken', token)
  }
}

// Remove JWT token from localStorage
function removeAuthToken(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('authToken')
  }
}

async function apiRequest<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`
  const token = getAuthToken()

  const config: RequestInit = {
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
    ...options,
  }

  try {
    const response = await fetch(url, config)
    const data: ApiResponse<T> = await response.json()

    if (!response.ok || !data.success) {
      throw new ApiError(data.error || `HTTP error! status: ${response.status}`, response.status)
    }

    return data.data as T
  } catch (error) {
    if (error instanceof ApiError) {
      throw error
    }
    throw new ApiError("Network error occurred")
  }
}

export const authApi = {
  // Register a new user
  async register(data: { username: string; email: string; password: string }): Promise<AuthResponse> {
    const response = await apiRequest<AuthResponse>("/api/auth/register", {
      method: "POST",
      body: JSON.stringify(data),
    })
    setAuthToken(response.token)
    return response
  },

  // Login user
  async login(data: { username: string; password: string }): Promise<AuthResponse> {
    const response = await apiRequest<AuthResponse>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(data),
    })
    setAuthToken(response.token)
    return response
  },

  // Logout user
  logout(): void {
    removeAuthToken()
  },

  // Check if user is authenticated
  isAuthenticated(): boolean {
    return getAuthToken() !== null
  },
}

export const notesApi = {
  // Get all notes
  async getAllNotes(): Promise<Note[]> {
    return apiRequest<Note[]>("/api/notes")
  },

  // Get a specific note
  async getNote(id: string): Promise<Note> {
    return apiRequest<Note>(`/api/notes/${id}`)
  },

  // Create a new note
  async createNote(data: { title: string; content: string }): Promise<Note> {
    return apiRequest<Note>("/api/notes", {
      method: "POST",
      body: JSON.stringify(data),
    })
  },

  // Update a note
  async updateNote(id: string, data: { title: string; content: string }): Promise<Note> {
    return apiRequest<Note>(`/api/notes/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    })
  },

  // Delete a note
  async deleteNote(id: string): Promise<string> {
    return apiRequest<string>(`/api/notes/${id}`, {
      method: "DELETE",
    })
  },

  // Share a note
  async shareNote(id: string): Promise<{ shareUrl: string }> {
    return apiRequest<{ shareUrl: string }>(`/api/notes/${id}/share`, {
      method: "POST",
    })
  },

  // Get a shared note
  async getSharedNote(token: string): Promise<Note> {
    return apiRequest<Note>(`/api/share/${token}`)
  },
}

export { ApiError, setAuthToken, removeAuthToken, getAuthToken }
export type { Note, AuthRequest, AuthResponse }
