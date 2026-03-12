<template>
  <div class="todo-item" :class="{ completed: todo.completed, editing: isEditing }">
    <div class="todo-content">
      <input
        type="checkbox"
        :checked="todo.completed"
        @change="toggleTodo"
        class="todo-checkbox"
      />
      
      <template v-if="isEditing">
        <input
          ref="editInput"
          v-model="editText"
          type="text"
          class="todo-edit-input"
          @keyup.enter="saveEdit"
          @keyup.escape="cancelEdit"
          @blur="saveEdit"
        />
      </template>
      <template v-else>
        <span class="todo-text" @dblclick="startEdit">{{ todo.text || 'Пустая задача' }}</span>
      </template>
    </div>
    
    <div class="todo-actions">
      <UButton
        v-if="!isEditing"
        color="gray"
        variant="ghost"
        icon="i-heroicons-pencil"
        size="xs"
        @click="startEdit"
      />
      <UButton
        color="red"
        variant="ghost"
        icon="i-heroicons-trash"
        size="xs"
        @click="$emit('delete')"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Todo } from '~/types'

const props = defineProps<{
  todo: Todo
}>()

const emit = defineEmits<{
  toggle: []
  delete: []
  update: [text: string]
}>()

const isEditing = ref(false)
const editText = ref(props.todo.text)
const editInput = ref<HTMLInputElement | null>(null)

const toggleTodo = () => {
  emit('toggle')
}

const startEdit = () => {
  isEditing.value = true
  editText.value = props.todo.text
  nextTick(() => {
    editInput.value?.focus()
  })
}

const saveEdit = () => {
  if (isEditing.value) {
    emit('update', editText.value)
    isEditing.value = false
  }
}

const cancelEdit = () => {
  editText.value = props.todo.text
  isEditing.value = false
}

watch(() => props.todo.text, (newText) => {
  editText.value = newText
})
</script>

<style lang="scss">
@import '~/assets/scss/main.scss';

.todo-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 0.5rem;
  transition: all 0.2s ease;
  
  &:hover {
    border-color: #d1d5db;
  }
  
  &.completed {
    .todo-text {
      text-decoration: line-through;
      color: #9ca3af;
    }
    
    .todo-checkbox {
      accent-color: #10b981;
    }
  }
  
  &.editing {
    border-color: #3b82f6;
    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.1);
  }
}

.todo-content {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex: 1;
  min-width: 0;
}

.todo-checkbox {
  width: 1.25rem;
  height: 1.25rem;
  cursor: pointer;
  accent-color: #10b981;
  flex-shrink: 0;
}

.todo-text {
  color: #111827;
  font-size: 0.9375rem;
  cursor: pointer;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  
  &:hover {
    color: #3b82f6;
  }
}

.todo-edit-input {
  flex: 1;
  padding: 0.375rem 0.5rem;
  border: 1px solid #d1d5db;
  border-radius: 0.25rem;
  font-size: 0.9375rem;
  outline: none;
  background-color: $color-white;
  color: $color-text-primary;

  &:focus {
    border-color: #3b82f6;
    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.1);
    background-color: $color-white;
    color: $color-text-primary;
  }
}

.todo-actions {
  display: flex;
  gap: 0.25rem;
  opacity: 0;
  transition: opacity 0.2s ease;
}

.todo-item:hover .todo-actions {
  opacity: 1;
}

@media (max-width: 640px) {
  .todo-actions {
    opacity: 1;
  }
}
</style>
