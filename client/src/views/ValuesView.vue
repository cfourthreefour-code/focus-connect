<script setup>
import { ref, onMounted } from 'vue'
import { getHonours } from '@/services/api'
import HonourCard from '@/components/honours/HonourCard.vue'
import HonourForm from '@/components/honours/HonourForm.vue'

const honours = ref([])
const isLoading = ref(true)
const error = ref('')

// fetch honours from api
async function fetchHonours() {
  isLoading.value = true
  error.value = ''
  
  try {
    const response = await getHonours()
    honours.value = response.data
  } catch (err) {
    console.error('fetch error:', err)
    error.value = err.message || 'Unable to load recognitions'
  } finally {
    isLoading.value = false
  }
}

// refresh after form submission
function handleRefresh() {
  fetchHonours()
}

onMounted(() => {
  fetchHonours()
})
</script>

<template>
  <div class="max-w-6xl mx-auto">
    <!-- header -->
    <div class="mb-6">
      <h1 class="text-2xl font-bold text-text-primary">Values in Action</h1>
      <p class="mt-1 text-text-secondary">
        Recognise colleagues who embody Focus Ireland's values
      </p>
    </div>
    
    <!-- two column layout -->
    <div class="grid gap-6 lg:grid-cols-3">
      <!-- left column: form -->
      <div class="lg:col-span-1">
        <div class="bg-white rounded-lg shadow-card border border-border-light p-5">
          <h2 class="text-lg font-semibold text-text-primary mb-4">
            Give Recognition
          </h2>
          <HonourForm @refresh="handleRefresh" />
        </div>
      </div>
      
      <!-- right column: feed -->
      <div class="lg:col-span-2">
        <h2 class="text-lg font-semibold text-text-primary mb-4">
          Recent Recognitions
        </h2>
        
        <!-- loading -->
        <div v-if="isLoading" class="text-center py-8">
          <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-fiori-blue mx-auto"></div>
          <p class="mt-2 text-text-secondary">Loading...</p>
        </div>
        
        <!-- error -->
        <div v-else-if="error" class="bg-error-light text-error p-4 rounded-lg">
          {{ error }}
          <button @click="fetchHonours" class="underline ml-2">Try again</button>
        </div>
        
        <!-- empty state -->
        <div v-else-if="honours.length === 0" class="text-center py-8 bg-white rounded-lg border border-border-light">
          <p class="text-text-secondary">No recognitions yet. Be the first!</p>
        </div>
        
        <!-- honours list -->
        <div v-else class="space-y-4">
          <HonourCard 
            v-for="honour in honours" 
            :key="honour.id" 
            :honour="honour"
          />
        </div>
      </div>
    </div>
  </div>
</template>