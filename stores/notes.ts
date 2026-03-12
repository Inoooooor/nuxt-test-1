import { defineStore } from 'pinia'
import type { Note, Todo } from '~/types'

const generateId = () => Math.random().toString(36).substring(2, 11)

const STORAGE_KEY = 'notes-app-data'

interface NotesState {
  notes: Note[]
  history: Note[][]
  historyIndex: number
}

export const useNotesStore = defineStore('notes', {
  state: (): NotesState => ({
    notes: [],
    history: [],
    historyIndex: -1
  }),

  getters: {
    allNotes: (state) => state.notes.sort((a, b) => b.updatedAt - a.updatedAt),
    
    getNoteById: (state) => (id: string) => {
      return state.notes.find(note => note.id === id)
    }
  },

  actions: {
    // Load from localStorage
    loadFromStorage() {
      if (import.meta.server) return
      
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        try {
          this.notes = JSON.parse(stored)
          this.saveHistory()
        } catch (e) {
          console.error('Failed to load from storage:', e)
        }
      } else {
        this.saveHistory()
      }
    },

    // Save to localStorage
    saveToStorage() {
      if (import.meta.server) return
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.notes))
    },

    // History management for undo/redo
    saveHistory() {
      // Remove any future history if we're in the middle
      this.history = this.history.slice(0, this.historyIndex + 1)
      this.history.push(JSON.parse(JSON.stringify(this.notes)))
      this.historyIndex++
      
      // Limit history size
      if (this.history.length > 50) {
        this.history.shift()
        this.historyIndex--
      }
    },

    undo() {
      if (this.historyIndex > 0) {
        this.historyIndex--
        this.notes = JSON.parse(JSON.stringify(this.history[this.historyIndex]))
        this.saveToStorage()
        return true
      }
      return false
    },

    redo() {
      if (this.historyIndex < this.history.length - 1) {
        this.historyIndex++
        this.notes = JSON.parse(JSON.stringify(this.history[this.historyIndex]))
        this.saveToStorage()
        return true
      }
      return false
    },

    canUndo() {
      return this.historyIndex > 0
    },

    canRedo() {
      return this.historyIndex < this.history.length - 1
    },

    // CRUD Operations
    createNote(title: string = 'Новая заметка') {
      const now = Date.now()
      const newNote: Note = {
        id: generateId(),
        title,
        todos: [],
        createdAt: now,
        updatedAt: now
      }
      this.notes.push(newNote)
      this.saveToStorage()
      this.saveHistory()
      return newNote
    },

    updateNote(id: string, updates: Partial<Note>) {
      const note = this.notes.find(n => n.id === id)
      if (note) {
        Object.assign(note, updates, { updatedAt: Date.now() })
        this.saveToStorage()
        this.saveHistory()
      }
    },

    deleteNote(id: string) {
      const index = this.notes.findIndex(n => n.id === id)
      if (index !== -1) {
        this.notes.splice(index, 1)
        this.saveToStorage()
        this.saveHistory()
      }
    },

    // Todo operations
    addTodo(noteId: string, text: string = '') {
      const note = this.notes.find(n => n.id === noteId)
      if (note) {
        const newTodo: Todo = {
          id: generateId(),
          text,
          completed: false
        }
        note.todos.push(newTodo)
        note.updatedAt = Date.now()
        this.saveToStorage()
        this.saveHistory()
        return newTodo
      }
      return null
    },

    updateTodo(noteId: string, todoId: string, updates: Partial<Todo>) {
      const note = this.notes.find(n => n.id === noteId)
      if (note) {
        const todo = note.todos.find(t => t.id === todoId)
        if (todo) {
          Object.assign(todo, updates)
          note.updatedAt = Date.now()
          this.saveToStorage()
          this.saveHistory()
        }
      }
    },

    deleteTodo(noteId: string, todoId: string) {
      const note = this.notes.find(n => n.id === noteId)
      if (note) {
        const index = note.todos.findIndex(t => t.id === todoId)
        if (index !== -1) {
          note.todos.splice(index, 1)
          note.updatedAt = Date.now()
          this.saveToStorage()
          this.saveHistory()
        }
      }
    },

    toggleTodo(noteId: string, todoId: string) {
      const note = this.notes.find(n => n.id === noteId)
      if (note) {
        const todo = note.todos.find(t => t.id === todoId)
        if (todo) {
          todo.completed = !todo.completed
          note.updatedAt = Date.now()
          this.saveToStorage()
          this.saveHistory()
        }
      }
    }
  }
})
