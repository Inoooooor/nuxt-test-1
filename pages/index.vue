<template>
  <div class="home-page">
    <header class="page-header">
      <div class="header-content">
        <h1 class="page-title">
          <i class="fa-solid fa-note-sticky"></i>
          Мои заметки
        </h1>
        <UButton
          color="gray"
          icon="i-heroicons-plus"
          size="lg"
          @click="createNewNote"
        >
          Новая заметка
        </UButton>
      </div>
    </header>
    
    <main class="page-main">
      <div v-if="notes.length === 0" class="empty-state">
        <div class="empty-state-icon">
          <i class="fa-regular fa-folder-open"></i>
        </div>
        <h2 class="empty-state-title">Заметок пока нет</h2>
        <p class="empty-state-description">
          Создайте свою первую заметку, чтобы начать
        </p>
        <UButton
          color="gray"
          icon="i-heroicons-plus"
          size="lg"
          @click="createNewNote"
        >
          Создать заметку
        </UButton>
      </div>
      
      <div v-else class="notes-grid">
        <NoteCard
          v-for="note in notes"
          :key="note.id"
          :note="note"
          @edit="navigateToEdit(note.id)"
          @delete="openDeleteModal(note)"
        />
      </div>
    </main>
    
    <ModalDialog
      v-model="deleteModalOpen"
      title="Удалить заметку"
      message="Вы уверены, что хотите удалить эту заметку? Это действие нельзя отменить."
      show-cancel
      cancel-text="Отмена"
      confirm-text="Удалить"
      confirm-color="red"
      @confirm="confirmDelete"
    />
  </div>
</template>

<script setup lang="ts">
import type { Note } from '~/types'

const notesStore = useNotesStore()
const router = useRouter()

const notes = computed(() => notesStore.allNotes)

const deleteModalOpen = ref(false)
const noteToDelete = ref<Note | null>(null)

// Load notes from storage on mount
onMounted(() => {
  notesStore.loadFromStorage()
})

const createNewNote = () => {
  const newNote = notesStore.createNote()
  router.push(`/note/${newNote.id}`)
}

const navigateToEdit = (id: string) => {
  router.push(`/note/${id}`)
}

const openDeleteModal = (note: Note) => {
  noteToDelete.value = note
  deleteModalOpen.value = true
}

const confirmDelete = () => {
  if (noteToDelete.value) {
    notesStore.deleteNote(noteToDelete.value.id)
    noteToDelete.value = null
  }
}

// Page metadata
useHead({
  title: 'Мои заметки - Приложение заметок'
})
</script>

<style lang="scss">
.home-page {
  min-height: 100vh;
  background: #f3f4f6;
}

.page-header {
  background: white;
  border-bottom: 1px solid #e5e7eb;
  padding: 1.5rem 2rem;
  position: sticky;
  top: 0;
  z-index: 10;
}

.header-content {
  max-width: 80rem;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.page-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #111827;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  
  i {
    color: #6b7280;
  }
}

.page-main {
  max-width: 80rem;
  margin: 0 auto;
  padding: 2rem;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4rem 2rem;
  text-align: center;
}

.empty-state-icon {
  font-size: 4rem;
  color: #d1d5db;
  margin-bottom: 1.5rem;
}

.empty-state-title {
  font-size: 1.5rem;
  font-weight: 600;
  color: #111827;
  margin: 0 0 0.5rem 0;
}

.empty-state-description {
  color: #6b7280;
  margin: 0 0 1.5rem 0;
  font-size: 1rem;
}

.notes-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(22rem, 1fr));
  gap: 1.5rem;
}

@media (max-width: 640px) {
  .page-header {
    padding: 1rem;
  }
  
  .header-content {
    flex-direction: column;
    gap: 1rem;
    align-items: stretch;
  }
  
  .page-title {
    justify-content: center;
  }
  
  .page-main {
    padding: 1rem;
  }
  
  .notes-grid {
    grid-template-columns: 1fr;
  }
}
</style>
