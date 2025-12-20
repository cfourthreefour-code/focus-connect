<script setup>
import { computed } from 'vue'

const props = defineProps({
  news: {
    type: Object,
    required: true
  }
})

/**
 * Category styling configuration
 * Maps category names to Tailwind classes
 */
const categoryStyles = {
  general: 'bg-gray-100 text-gray-800',
  announcements: 'bg-fiori-blue-light text-fiori-blue-dark',
  regional: 'bg-focus-green-light text-focus-green-dark',
  policy: 'bg-warning-light text-warning',
  volunteer: 'bg-value-dignity/10 text-value-dignity'
}

/**
 * Get the appropriate CSS classes for the category badge
 */
const categoryClass = computed(() => {
  return categoryStyles[props.news.category] || categoryStyles.general
})

/**
 * Format the category name for display
 */
const categoryLabel = computed(() => {
  const labels = {
    general: 'General',
    announcements: 'Announcement',
    regional: 'Regional Update',
    policy: 'Policy Change',
    volunteer: 'Volunteer News'
  }
  return labels[props.news.category] || props.news.category
})

/**
 * Format date for display
 * Shows relative time for recent items, full date for older items
 */
function formatDate(dateString) {
  const date = new Date(dateString)
  const now = new Date()
  const diffMs = now - date
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))
  
  if (diffDays === 0) {
    return 'Today'
  } else if (diffDays === 1) {
    return 'Yesterday'
  } else if (diffDays < 7) {
    return `${diffDays} days ago`
  } else {
    return date.toLocaleDateString('en-IE', {
      day: 'numeric',
      month: 'short',
      year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined
    })
  }
}
</script>

<template>
  <article 
    class="bg-white rounded-lg shadow-card border border-border-light overflow-hidden hover:shadow-card-hover transition-shadow"
  >
    <!-- Optional image -->
    <div v-if="news.image_url" class="h-40 bg-gray-100">
      <img 
        :src="news.image_url" 
        :alt="news.title" 
        class="w-full h-full object-cover"
      />
    </div>
    
    <div class="p-4">
      <!-- Header: Category badge and pinned indicator -->
      <div class="flex items-center justify-between gap-2">
        <span 
          class="inline-block px-2 py-1 text-xs font-medium rounded-full"
          :class="categoryClass"
        >
          {{ categoryLabel }}
        </span>
        
        <!-- Pinned indicator -->
        <span 
          v-if="news.is_pinned" 
          class="inline-flex items-center text-xs text-text-tertiary"
          title="Pinned"
        >
          <svg 
            class="w-4 h-4" 
            fill="currentColor" 
            viewBox="0 0 20 20"
          >
            <path d="M10 2a1 1 0 011 1v1.323l3.954 1.582 1.599-.8a1 1 0 01.894 1.79l-1.233.616 1.738 5.42a1 1 0 01-.285 1.05A3.989 3.989 0 0115 15a3.989 3.989 0 01-2.667-1.019 1 1 0 01-.285-1.05l1.715-5.349L11 6.477V16h2a1 1 0 110 2H7a1 1 0 110-2h2V6.477L6.237 7.582l1.715 5.349a1 1 0 01-.285 1.05A3.989 3.989 0 015 15a3.989 3.989 0 01-2.667-1.019 1 1 0 01-.285-1.05l1.738-5.42-1.233-.617a1 1 0 01.894-1.788l1.599.799L9 4.323V3a1 1 0 011-1z" />
          </svg>
        </span>
      </div>
      
      <!-- Title -->
      <h3 class="mt-2 text-lg font-semibold text-text-primary line-clamp-2">
        {{ news.title }}
      </h3>
      
      <!-- Summary -->
      <p class="mt-1 text-text-secondary text-sm line-clamp-2">
        {{ news.summary || news.content }}
      </p>
      
      <!-- Location badge (if regional) -->
      <div v-if="news.location && news.location !== 'all'" class="mt-2">
        <span class="inline-flex items-center text-xs text-text-tertiary">
          <svg 
            class="w-3 h-3 mr-1" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              stroke-linecap="round" 
              stroke-linejoin="round" 
              stroke-width="2" 
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            />
            <path 
              stroke-linecap="round" 
              stroke-linejoin="round" 
              stroke-width="2" 
              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
          {{ news.location.charAt(0).toUpperCase() + news.location.slice(1) }}
        </span>
      </div>
      
      <!-- Meta: Author and date -->
      <div class="mt-3 pt-3 border-t border-border-light flex items-center justify-between text-xs text-text-tertiary">
        <span v-if="news.author">{{ news.author }}</span>
        <span v-else></span>
        <span>{{ formatDate(news.created_at) }}</span>
      </div>
    </div>
  </article>
</template>