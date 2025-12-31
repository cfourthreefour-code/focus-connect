<script setup>
const emit = defineEmits(['select'])

const suggestions = [
  "What should I do if a family is refused emergency accommodation?",
  "How do I handle a mental health crisis?",
  "What are the rules about sharing client information?",
  "How do I submit an expense claim?",
  "What safeguarding training do volunteers need?"
]
</script>

<template>
  <div class="space-y-2">
    <p class="text-sm text-text-secondary mb-3">Try asking:</p>
    <button
      v-for="question in suggestions"
      :key="question"
      @click="emit('select', question)"
      class="block w-full text-left px-3 py-2 text-sm bg-gray-50 hover:bg-fiori-blue-light 
             text-text-secondary hover:text-fiori-blue rounded-md transition-colors"
    >
      {{ question }}
    </button>
  </div>
</template>
