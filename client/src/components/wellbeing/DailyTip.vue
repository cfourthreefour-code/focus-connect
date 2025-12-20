<script setup>
import { ref, onMounted } from 'vue'

const tip = ref('')
const loading = ref(true)

async function getTip() {
  try {
const res = await fetch(`${import.meta.env.VITE_API_URL}/wellbeing/tip`)  
  const data = await res.json()
    if (data.success) {
      tip.value = data.tip
    }
  } catch (err) {
    console.error('oops, failed to get tip')
    tip.value = 'Take a deep breath. You are doing great.'
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  getTip()
})
</script>

<template>
  <div class="bg-teal-50 border border-teal-100 rounded-lg p-6 mb-8 text-center shadow-sm">
    <h3 class="text-teal-800 font-semibold mb-2 uppercase tracking-wide text-sm">
      ✨ Daily Wellbeing Tip
    </h3>
    
    <div v-if="loading" class="animate-pulse h-6 bg-teal-100 w-1/2 mx-auto rounded"></div>
    
    <p v-else class="text-xl text-teal-900 font-medium italic">
      "{{ tip }}"
    </p>
  </div>
</template>