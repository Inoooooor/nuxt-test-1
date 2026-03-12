<template>
  <div class="note-form">
    <div class="note-form-header">
      <UInput
        v-model="localTitle"
        placeholder="Название заметки"
        class="title-input"
        size="xl"
        @update:model-value="$emit('update:title', $event)"
      />
    </div>
    
    <div class="note-form-body">
      <div class="todos-header">
        <h4 class="todos-title">
          <i class="fa-solid fa-list-check"></i>
          Задачи
        </h4>
        <UButton
          color="gray"
          variant="outline"
          size="sm"
          icon="i-heroicons-plus"
          @click="$emit('add-todo')"
        >
          Добавить задачу
        </UButton>
      </div>
      
      <div v-if="todos.length === 0" class="empty-todos">
        <i class="fa-regular fa-clipboard"></i>
        <p>Задач пока нет. Нажмите «Добавить задачу», чтобы создать её.</p>
      </div>
      
      <TransitionGroup name="todo-list" tag="div" class="todos-container">
        <TodoItem
          v-for="todo in todos"
          :key="todo.id"
          :todo="todo"
          @toggle="$emit('toggle-todo', todo.id)"
          @delete="$emit('delete-todo', todo.id)"
          @update="handleUpdateTodo(todo.id, $event)"
        />
      </TransitionGroup>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Todo } from '~/types'

const props = defineProps<{
  title: string
  todos: Todo[]
}>()

const emit = defineEmits<{
  'update:title': [title: string]
  'add-todo': []
  'toggle-todo': [todoId: string]
  'delete-todo': [todoId: string]
}>()

const localTitle = ref(props.title)

const handleUpdateTodo = (todoId: string, newText: string) => {
  emit('update-todo', todoId, newText)
}

defineExpose({
  resetTitle: () => {
    localTitle.value = props.title
  }
})

watch(() => props.title, (newTitle) => {
  localTitle.value = newTitle
})
</script>

<style lang="scss">
.note-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.note-form-header {
  background: white;
  padding: 1rem;
  border-radius: 0.5rem;
  border: 1px solid #e5e7eb;
}

.title-input {
  width: 100%;

  :deep(input) {
    font-size: 1.25rem;
    font-weight: 600;
    border: none;
    padding: 0.5rem;
    background-color: white;
    color: #111827;

    &:focus {
      box-shadow: none;
      background-color: white;
      color: #111827;
    }
  }
}

.note-form-body {
  background: #f9fafb;
  border-radius: 0.5rem;
  padding: 1.25rem;
}

.todos-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.todos-title {
  font-size: 1rem;
  font-weight: 600;
  color: #374151;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  i {
    color: #6b7280;
  }
}

.empty-todos {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 3rem 1rem;
  color: #9ca3af;
  text-align: center;
  
  i {
    font-size: 3rem;
    margin-bottom: 1rem;
  }
  
  p {
    margin: 0;
    font-size: 0.9375rem;
  }
}

.todos-container {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

// Transition animations
.todo-list-enter-active,
.todo-list-leave-active {
  transition: all 0.3s ease;
}

.todo-list-enter-from {
  opacity: 0;
  transform: translateX(-20px);
}

.todo-list-leave-to {
  opacity: 0;
  transform: translateX(20px);
}
</style>
