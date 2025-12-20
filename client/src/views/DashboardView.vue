<script setup>
import { ref, onMounted } from 'vue'
import { getNews } from '@/services/api'
import NewsCard from '@/components/dashboard/NewsCard.vue'

// ============================================
// State
// ============================================
const newsItems = ref([])
const isLoading = ref(true)
const error = ref('')

// Filter state
const selectedCategory = ref('all')
const selectedLocation = ref('all')

// Filter options
const categories = [
  { value: 'all', label: 'All Categories' },
  { value: 'announcements', label: 'Announcements' },
  { value: 'regional', label: 'Regional Updates' },
  { value: 'policy', label: 'Policy Changes' },
  { value: 'volunteer', label: 'Volunteer News' },
  { value: 'general', label: 'General' }
]

const locations = [
  { value: 'all', label: 'All Locations' },
  { value: 'dublin', label: 'Dublin' },
  { value: 'cork', label: 'Cork' },
  { value: 'limerick', label: 'Limerick' },
  { value: 'galway', label: 'Galway' }
]

// ============================================
// Methods
// ============================================

/**
 * Fetch news items from API with current filters
 */
async function fetchNews() {
  isLoading.value = true
  error.value = ''
  
  try {
    const filters = {}
    
    if (selectedCategory.value !== 'all') {
      filters.category = selectedCategory.value
    }
    
    if (selectedLocation.value !== 'all') {
      filters.location = selectedLocation.value
    }
    
    const response = await getNews(filters)
    newsItems.value = response.data
    
  } catch (err) {
    console.error('Failed to fetch news:', err)
    error.value = err.message || 'Failed to load news. Please try again.'
  } finally {
    isLoading.value = false
  }
}

/**
 * Handle filter change
 */
function handleFilterChange() {
  fetchNews()
}

// ============================================
// Lifecycle
// ============================================
onMounted(() => {
  fetchNews()
})
</script>

<template>
  <div class="max-w-6xl mx-auto">
    <!-- Page Header -->
    <div class="mb-6">
      <h1 class="text-2xl font-bold text-text-primary">Company News</h1>
      <p class="mt-1 text-text-secondary">
        Stay updated with the latest news and announcements from Focus Ireland
      </p>
    </div>
    
    <!-- Filters -->
    <div class="mb-6 flex flex-col sm:flex-row gap-4">
      <!-- Category Filter -->
      <div class="flex-1 sm:max-w-xs">
        <label for="category-filter" class="sr-only">Filter by category</label>
        <select
          id="category-filter"
          v-model="selectedCategory"
          @change="handleFilterChange"
          class="w-full px-3 py-2 border border-border rounded-md bg-white text-text-primary
                 focus:ring-2 focus:ring-fiori-blue focus:border-fiori-blue"
        >
          <option v-for="cat in categories" :key="cat.value" :value="cat.value">
            {{ cat.label }}
          </option>
        </select>
      </div>
      
      <!-- Location Filter -->
      <div class="flex-1 sm:max-w-xs">
        <label for="location-filter" class="sr-only">Filter by location</label>
        <select
          id="location-filter"
          v-model="selectedLocation"
          @change="handleFilterChange"
          class="w-full px-3 py-2 border border-border rounded-md bg-white text-text-primary
                 focus:ring-2 focus:ring-fiori-blue focus:border-fiori-blue"
        >
          <option v-for="loc in locations" :key="loc.value" :value="loc.value">
            {{ loc.label }}
          </option>
        </select>
      </div>
    </div>
    
    <!-- Loading State -->
    <div v-if="isLoading" class="flex flex-col items-center justify-center py-12">
      <div class="animate-spin rounded-full h-10 w-10 border-b-2 border-fiori-blue"></div>
      <p class="mt-4 text-text-secondary">Loading news...</p>
    </div>
    
    <!-- Error State -->
    <div 
      v-else-if="error" 
      class="bg-error-light border border-error/20 rounded-lg p-4"
    >
      <div class="flex items-start">
        <svg 
          class="w-5 h-5 text-error mt-0.5" 
          fill="currentColor" 
          viewBox="0 0 20 20"
        >
          <path 
            fill-rule="evenodd" 
            d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" 
            clip-rule="evenodd" 
          />
        </svg>
        <div class="ml-3">
          <h3 class="text-sm font-medium text-error">Error loading news</h3>
          <p class="mt-1 text-sm text-error/80">{{ error }}</p>
          <button 
            @click="fetchNews"
            class="mt-2 text-sm font-medium text-error hover:text-error/80 underline"
          >
            Try again
          </button>
        </div>
      </div>
    </div>
    
    <!-- Empty State -->
    <div 
      v-else-if="newsItems.length === 0" 
      class="text-center py-12 bg-white rounded-lg border border-border-light"
    >
      <svg 
        class="mx-auto h-12 w-12 text-text-tertiary" 
        fill="none" 
        stroke="currentColor" 
        viewBox="0 0 24 24"
      >
        <path 
          stroke-linecap="round" 
          stroke-linejoin="round" 
          stroke-width="2" 
          d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
        />
      </svg>
      <h3 class="mt-4 text-lg font-medium text-text-primary">No news found</h3>
      <p class="mt-1 text-text-secondary">
        Try adjusting your filters or check back later for updates.
      </p>
    </div>
    
    <!-- News Grid -->
    <div 
      v-else 
      class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
    >
      <NewsCard 
        v-for="item in newsItems" 
        :key="item.id" 
        :news="item"
      />
    </div>
    
    <!-- Results Count -->
    <div v-if="!isLoading && newsItems.length > 0" class="mt-6 text-sm text-text-tertiary">
      Showing {{ newsItems.length }} news item{{ newsItems.length === 1 ? '' : 's' }}
    </div>
  </div>
</template>