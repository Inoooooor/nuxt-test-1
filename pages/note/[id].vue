<template>
  <div class="edit-page">
    <header class="page-header">
      <div class="header-content">
        <div class="header-left">
          <UButton
            color="gray"
            variant="ghost"
            icon="i-heroicons-arrow-left"
            @click="goBack"
          >
            Назад
          </UButton>
          <h1 class="page-title">Редактирование заметки</h1>
        </div>
        <div class="header-actions">
          <div class="undo-redo-actions">
            <UButton
              color="gray"
              variant="outline"
              icon="i-heroicons-arrow-uturn-left"
              :disabled="!canUndo"
              title="Отменить (Ctrl+Z)"
              @click="handleUndo"
            />
            <UButton
              color="gray"
              variant="outline"
              icon="i-heroicons-arrow-uturn-right"
              :disabled="!canRedo"
              title="Повторить (Shift+Ctrl+Z)"
              @click="handleRedo"
            />
          </div>
          <UButton
            color="gray"
            variant="outline"
            @click="openCancelModal"
          >
            Отмена
          </UButton>
          <UButton
            color="red"
            variant="outline"
            icon="i-heroicons-trash"
            @click="openDeleteModal"
          >
            Удалить
          </UButton>
          <UButton
            color="gray"
            icon="i-heroicons-check"
            @click="saveChanges"
          >
            Сохранить
          </UButton>
        </div>
      </div>
    </header>
    
    <main class="page-main">
      <div v-if="!note" class="not-found">
        <i class="fa-solid fa-triangle-exclamation"></i>
        <h2>Заметка не найдена</h2>
        <UButton to="/" color="gray">На главную</UButton>
      </div>
      
      <div v-else class="edit-container">
        <NoteForm
          ref="noteFormRef"
          :title="localTitle"
          :todos="localTodos"
          @update:title="localTitle = $event"
          @add-todo="addTodo"
          @toggle-todo="toggleTodo"
          @delete-todo="deleteTodo"
          @update-todo="updateTodo"
        />
      </div>
    </main>
    
    <!-- Delete Confirmation Modal -->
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
    
    <!-- Cancel Confirmation Modal -->
    <ModalDialog
      v-model="cancelModalOpen"
      title="Отменить редактирование"
      message="Вы уверены, что хотите отменить? Все несохранённые изменения будут потеряны."
      show-cancel
      cancel-text="Продолжить редактирование"
      confirm-text="Отменить изменения"
      confirm-color="red"
      @confirm="confirmCancel"
    />
  </div>
</template>

<script setup lang="ts">
import type { Todo } from '~/types'

const route = useRoute()
const router = useRouter()
const notesStore = useNotesStore()

const noteId = computed(() => route.params.id as string)
const note = computed(() => notesStore.getNoteById(noteId.value))

// Local state for editing
const localTitle = ref('')
const localTodos = ref<Todo[]>([])

const deleteModalOpen = ref(false)
const cancelModalOpen = ref(false)

// Keyboard shortcuts for undo/redo
const handleKeyDown = (event: KeyboardEvent) => {
  if ((event.ctrlKey || event.metaKey) && event.key === 'z') {
    event.preventDefault()
    if (event.shiftKey) {
      handleRedo()
    } else {
      handleUndo()
    }
  }
}

onMounted(() => {
  notesStore.loadFromStorage()
  
  if (note.value) {
    localTitle.value = note.value.title
    localTodos.value = [...note.value.todos]
  }
  
  window.addEventListener('keydown', handleKeyDown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeyDown)
})

// Watch for note changes
watch(note, (newNote) => {
  if (newNote) {
    localTitle.value = newNote.title
    localTodos.value = [...newNote.todos]
  }
}, { immediate: true })

const canUndo = computed(() => notesStore.canUndo())
const canRedo = computed(() => notesStore.canRedo())

const handleUndo = () => {
  notesStore.undo()
  if (note.value) {
    localTitle.value = note.value.title
    localTodos.value = [...note.value.todos]
  }
}

const handleRedo = () => {
  notesStore.redo()
  if (note.value) {
    localTitle.value = note.value.title
    localTodos.value = [...note.value.todos]
  }
}

const addTodo = () => {
  if (note.value) {
    notesStore.addTodo(note.value.id)
    localTodos.value = [...note.value.todos]
  }
}

const toggleTodo = (todoId: string) => {
  if (note.value) {
    notesStore.toggleTodo(note.value.id, todoId)
    localTodos.value = [...note.value.todos]
  }
}

const deleteTodo = (todoId: string) => {
  if (note.value) {
    notesStore.deleteTodo(note.value.id, todoId)
    localTodos.value = [...note.value.todos]
  }
}

const updateTodo = (todoId: string, newText: string) => {
  if (note.value) {
    notesStore.updateTodo(note.value.id, todoId, { text: newText })
    localTodos.value = [...note.value.todos]
  }
}

const saveChanges = () => {
  if (note.value) {
    notesStore.updateNote(note.value.id, {
      title: localTitle.value,
      todos: localTodos.value
    })
    router.push('/')
  }
}

const goBack = () => {
  router.push('/')
}

const openDeleteModal = () => {
  deleteModalOpen.value = true
}

const confirmDelete = () => {
  if (note.value) {
    notesStore.deleteNote(note.value.id)
    router.push('/')
  }
}

const openCancelModal = () => {
  cancelModalOpen.value = true
}

const confirmCancel = () => {
  router.push('/')
}

// Page metadata
useHead({
  title: () => note.value ? `Редактирование "${note.value.title}" - Приложение заметок` : 'Редактирование заметки - Приложение заметок'
})
</script>

<style lang="scss">
.edit-page {
  min-height: 100vh;
  background: #f3f4f6;
}

.page-header {
  background: white;
  border-bottom: 1px solid #e5e7eb;
  padding: 1rem 2rem;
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

.header-left {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.page-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: #111827;
  margin: 0;
}

.header-actions {
  display: flex;
  gap: 0.5rem;
  align-items: center;
}

.undo-redo-actions {
  display: flex;
  gap: 0.25rem;
  margin-right: 0.5rem;
  padding-right: 0.5rem;
  border-right: 1px solid #e5e7eb;
}

.page-main {
  max-width: 80rem;
  margin: 0 auto;
  padding: 2rem;
}

.not-found {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4rem 2rem;
  text-align: center;
  
  i {
    font-size: 3rem;
    color: #f59e0b;
    margin-bottom: 1rem;
  }
  
  h2 {
    font-size: 1.25rem;
    color: #374151;
    margin: 0 0 1.5rem 0;
  }
}

.edit-container {
  background: white;
  border-radius: 0.75rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  padding: 1.5rem;
}

@media (max-width: 768px) {
  .page-header {
    padding: 1rem;
  }
  
  .header-content {
    flex-direction: column;
    gap: 1rem;
  }
  
  .header-left {
    width: 100%;
    justify-content: space-between;
  }
  
  .header-actions {
    width: 100%;
    flex-wrap: wrap;
    justify-content: center;
  }
  
  .undo-redo-actions {
    border-right: none;
    margin-right: 0;
    padding-right: 0;
    order: -1;
    width: 100%;
    justify-content: center;
    margin-bottom: 0.5rem;
  }
  
  .page-main {
    padding: 1rem;
  }
  
  .edit-container {
    padding: 1rem;
  }
}
</style>
