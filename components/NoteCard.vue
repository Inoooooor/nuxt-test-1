<template>
  <div class="note-card flex flex-col ">
    <div class="note-card-header">
      <h3 class="note-card-title">{{ note.title }}</h3>
      <div class="note-card-actions">
        <UButton
          color="gray"
          variant="ghost"
          icon="i-heroicons-pencil"
          size="sm"
          @click="$emit('edit')"
        />
        <UButton
          color="red"
          variant="ghost"
          icon="i-heroicons-trash"
          size="sm"
          @click="$emit('delete')"
        />
      </div>
    </div>
    
    <div class="note-card-body">
      <div v-if="note.todos.length === 0" class="no-todos">
        <i class="fa-regular fa-clipboard"></i>
        <span>Задач пока нет</span>
      </div>
      <div v-else class="todos-preview">
        <div
          v-for="todo in previewTodos"
          :key="todo.id"
          class="todo-preview-item"
        >
          <input
            type="checkbox"
            :checked="todo.completed"
            disabled
            class="todo-checkbox-disabled"
          />
          <span :class="{ completed: todo.completed }">{{ todo.text || 'Пустая задача' }}</span>
        </div>
        <div v-if="note.todos.length > MAX_PREVIEW_TODOS" class="todos-more">
          ещё +{{ note.todos.length - MAX_PREVIEW_TODOS }}
        </div>
      </div>
    </div>
    
    <div class="note-card-footer mt-auto">
      <span class="todo-count">
        <i class="fa-solid fa-list-check"></i>
        {{ completedCount }}/{{ note.todos.length }} выполнено
      </span>
      <span class="updated-date">
        <i class="fa-regular fa-clock"></i>
        {{ formatDate(note.updatedAt) }}
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Note } from '~/types'

const MAX_PREVIEW_TODOS = 4

const props = defineProps<{
  note: Note
}>()

defineEmits<{
  edit: []
  delete: []
}>()

const previewTodos = computed(() => {
  return props.note.todos.slice(0, MAX_PREVIEW_TODOS)
})

const completedCount = computed(() => {
  return props.note.todos.filter(t => t.completed).length
})

const formatDate = (timestamp: number) => {
  const date = new Date(timestamp)
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  
  if (days === 0) {
    return date.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })
  } else if (days === 1) {
    return 'Вчера'
  } else if (days < 7) {
    return `${days} дн. назад`
  } else {
    return date.toLocaleDateString('ru-RU', { month: 'short', day: 'numeric' })
  }
}
</script>

<style lang="scss">
.note-card {
  background: white;
  border-radius: 0.75rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e5e7eb;
  overflow: hidden;
  transition: all 0.2s ease;
  
  &:hover {
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    transform: translateY(-2px);
  }
}

.note-card-header {
  padding: 1rem 1.25rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #f3f4f6;
}

.note-card-title {
  font-size: 1.125rem;
  font-weight: 600;
  color: #111827;
  margin: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 70%;
}

.note-card-actions {
  display: flex;
  gap: 0.25rem;
}

.note-card-body {
  padding: 1.25rem;
  min-height: 8rem;
}

.no-todos {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 6rem;
  color: #9ca3af;
  
  i {
    font-size: 2rem;
    margin-bottom: 0.5rem;
  }
}

.todos-preview {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.todo-preview-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #4b5563;
  font-size: 0.875rem;
  
  .completed {
    text-decoration: line-through;
    color: #9ca3af;
  }
}

.todo-checkbox-disabled {
  width: 1rem;
  height: 1rem;
  cursor: not-allowed;
  accent-color: #10b981;
}

.todos-more {
  color: #6b7280;
  font-size: 0.75rem;
  font-style: italic;
  margin-top: 0.25rem;
}

.note-card-footer {
  padding: 0.75rem 1.25rem;
  background: #f9fafb;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.75rem;
  color: #6b7280;
}

.todo-count,
.updated-date {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  
  i {
    font-size: 0.75rem;
  }
}
</style>
