<script setup>
import { ref, onMounted } from 'vue'
import DailyTip from '../components/wellbeing/DailyTip.vue'
import ResourceCard from '../components/wellbeing/ResourceCard.vue'

const categories = ref([])
const loading = ref(true)
const error = ref(false)

// fetch all resources grouped by category
async function fetchResources() {
  try {


    /**
    Here I spent some trying to discover and fix a bug
    which was that I was adding /api again, for the 2nd time
     */  

const res = await fetch(`${import.meta.env.VITE_API_URL}/wellbeing`)
    const data = await res.json()
    
    if (data.success) {
      categories.value = data.categories
    }
  } catch (err) {
    console.error('failed to load wellbeing data', err)
    error.value = true
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchResources()
})
</script>

<template>
  <div class="max-w-6xl mx-auto pb-12">
    <div class="mb-8">
      <h1 class="text-2xl font-bold text-slate-900">Wellbeing Centre</h1>
      <p class="text-slate-600 mt-1">Support resources, contacts, and tips for your health.</p>
    </div>

    <DailyTip />

    <div v-if="loading" class="text-center py-12">
      <div class="animate-spin h-8 w-8 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-2"></div>
      <p class="text-slate-500">Loading resources...</p>
    </div>

    <div v-else-if="error" class="bg-red-50 text-red-600 p-4 rounded-lg text-center">
      Unable to load resources. Please try again later.
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <ResourceCard 
        v-for="cat in categories" 
        :key="cat.id" 
        :category="cat" 
      />
    </div>
  </div>
</template>