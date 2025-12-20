<script setup>
import { computed } from 'vue'

const props = defineProps({
  honour: {
    type: Object,
    required: true
  }
})

// colors for each value
const valueColors = {
  dignity: 'bg-purple-100 text-purple-800',
  quality: 'bg-blue-100 text-blue-800',
  social_justice: 'bg-green-100 text-green-800',
  empowerment: 'bg-orange-100 text-orange-800'
}

const valueLabels = {
  dignity: 'Dignity',
  quality: 'Quality',
  social_justice: 'Social Justice',
  empowerment: 'Empowerment'
}

const badgeClass = computed(() => {
  return valueColors[props.honour.valueTag] || 'bg-gray-100 text-gray-800'
})

const valueLabel = computed(() => {
  return valueLabels[props.honour.valueTag] || props.honour.valueTag
})

// simple date format
function formatDate(dateStr) {
  const date = new Date(dateStr)
  const now = new Date()
  const diffDays = Math.floor((now - date) / (1000 * 60 * 60 * 24))
  
  if (diffDays === 0) return 'Today'
  if (diffDays === 1) return 'Yesterday'
  if (diffDays < 7) return `${diffDays} days ago`
  
  return date.toLocaleDateString('en-IE', { day: 'numeric', month: 'short' })
}
</script>

<template>
  <div class="bg-white rounded-lg shadow-card border border-border-light p-4">
    <!-- header row -->
    <div class="flex items-start justify-between mb-3">
      <span 
        class="inline-block px-3 py-1 text-xs font-medium rounded-full"
        :class="badgeClass"
      >
        {{ valueLabel }}
      </span>
      <span class="text-xs text-text-tertiary">
        {{ formatDate(honour.date) }}
      </span>
    </div>
    
    <!-- who got recognised -->
    <div class="mb-3">
      <p class="text-text-primary">
        <span class="font-semibold">{{ honour.receiverName }}</span>
        was recognised for demonstrating {{ valueLabel.toLowerCase() }}
      </p>
    </div>
    
    <!-- the message -->
    <p class="text-text-secondary italic text-sm">
      "{{ honour.message }}"
    </p>
    
    <!-- who sent it -->
    <div class="mt-3 pt-3 border-t border-border-light">
      <p class="text-xs text-text-tertiary">
        — {{ honour.senderName }}
      </p>
    </div>
  </div>
</template>