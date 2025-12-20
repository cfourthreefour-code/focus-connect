<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
    locations: { type: Array, default: () => [] },
    isSearching: { type: Boolean, default: false }
})

const emit = defineEmits(['search', 'filter-change'])

const searchQuery = ref('')
const selectedEntity = ref('')
const selectedLocation = ref('')

// debounce search
let searchTimeout = null
watch(searchQuery, (val) => {
    clearTimeout(searchTimeout)
    searchTimeout = setTimeout(() => {
        emit('search', val)
    }, 300)
})

watch([selectedEntity, selectedLocation], () => {
    emit('filter-change', {
        entity: selectedEntity.value,
        location: selectedLocation.value
    })
    // re-trigger search with new filters if there's a query
    if (searchQuery.value) {
        emit('search', searchQuery.value)
    }
})

function clearFilters() {
    searchQuery.value = ''
    selectedEntity.value = ''
    selectedLocation.value = ''
    emit('search', '')
}

const hasActiveFilters = () => {
    return searchQuery.value || selectedEntity.value || selectedLocation.value
}

const locationLabels = {
    dublin: 'Dublin',
    cork: 'Cork',
    limerick: 'Limerick',
    galway: 'Galway',
    waterford: 'Waterford',
    sligo: 'Sligo'
}
</script>

<template>
  <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
    <div class="flex flex-col sm:flex-row gap-3">
      <!-- Search Input -->
      <div class="flex-1 relative">
        <svg 
          class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
          fill="none" stroke="currentColor" viewBox="0 0 24 24"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search by name, role, or expertise..."
          class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
        />
        <!-- Loading indicator -->
        <div 
          v-if="isSearching"
          class="absolute right-3 top-1/2 -translate-y-1/2"
        >
          <div class="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
      </div>

      <!-- Entity Filter -->
      <div class="sm:w-48">
        <select
          v-model="selectedEntity"
          class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
        >
          <option value="">All Entities</option>
          <option value="clg">Focus Ireland CLG</option>
          <option value="housing">Focus Housing</option>
        </select>
      </div>

      <!-- Location Filter -->
      <div class="sm:w-40">
        <select
          v-model="selectedLocation"
          class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
        >
          <option value="">All Locations</option>
          <option v-for="loc in locations" :key="loc" :value="loc">
            {{ locationLabels[loc] || loc }}
          </option>
        </select>
      </div>

      <!-- Clear Button -->
      <button
        v-if="hasActiveFilters()"
        @click="clearFilters"
        class="px-3 py-2 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
      >
        Clear
      </button>
    </div>

    <!-- Active filter pills -->
    <div v-if="hasActiveFilters()" class="mt-3 flex flex-wrap gap-2">
      <span 
        v-if="searchQuery"
        class="inline-flex items-center gap-1 px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-700"
      >
        Search: "{{ searchQuery }}"
        <button @click="searchQuery = ''" class="hover:text-blue-900">×</button>
      </span>
      <span 
        v-if="selectedEntity"
        class="inline-flex items-center gap-1 px-2 py-1 text-xs rounded-full bg-emerald-100 text-emerald-700"
      >
        {{ selectedEntity === 'clg' ? 'Focus Ireland CLG' : 'Focus Housing' }}
        <button @click="selectedEntity = ''" class="hover:text-emerald-900">×</button>
      </span>
      <span 
        v-if="selectedLocation"
        class="inline-flex items-center gap-1 px-2 py-1 text-xs rounded-full bg-purple-100 text-purple-700"
      >
        {{ locationLabels[selectedLocation] || selectedLocation }}
        <button @click="selectedLocation = ''" class="hover:text-purple-900">×</button>
      </span>
    </div>
  </div>
</template>
