<script setup>
defineProps({
  message: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <div 
    class="flex"
    :class="message.role === 'user' ? 'justify-end' : 'justify-start'"
  >
    <div 
      class="max-w-[80%] rounded-lg px-4 py-3"
      :class="message.role === 'user' 
        ? 'bg-fiori-blue text-white' 
        : 'bg-gray-100 text-text-primary'"
    >
      <!-- Message content -->
      <p class="whitespace-pre-wrap">{{ message.content }}</p>
      
      <!-- Sources (for assistant messages) -->
      <div v-if="message.sources && message.sources.length > 0" class="mt-2 pt-2 border-t border-gray-200">
        <p class="text-xs text-text-tertiary">
          Sources: {{ message.sources.join(', ') }}
        </p>
      </div>
      
      <!-- Processing time (for assistant messages) -->
      <p v-if="message.processingTime" class="mt-1 text-xs opacity-60">
        Processed in {{ message.processingTime }}ms
      </p>
    </div>
  </div>
</template>