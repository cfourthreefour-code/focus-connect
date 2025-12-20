<script setup>
const props = defineProps({
  category: Object
})
</script>

<template>
  <div class="bg-white rounded-lg shadow-card border border-slate-200 overflow-hidden h-full flex flex-col">
    <div class="bg-slate-50 p-4 border-b border-slate-100 flex items-center gap-3">
      <div class="p-2 bg-white rounded-full shadow-sm text-xl">
        <span v-if="category.icon === 'brain'">🧠</span>
        <span v-else-if="category.icon === 'heart'">🫀</span>
        <span v-else-if="category.icon === 'clock'">⏰</span>
        <span v-else>📋</span>
      </div>
      <div>
        <h3 class="font-bold text-slate-800">{{ category.title }}</h3>
        <p class="text-xs text-slate-500">{{ category.description }}</p>
      </div>
    </div>

    <div class="p-4 flex-1">
      <ul class="space-y-4">
        <li v-for="item in category.resources" :key="item.id" class="flex flex-col gap-1">
          <div class="flex justify-between items-start">
            <span class="font-medium text-slate-700">{{ item.title }}</span>
            
            <a 
              v-if="item.url" 
              :href="item.url" 
              target="_blank"
              class="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded hover:bg-blue-100 transition-colors"
            >
              Visit ↗
            </a>
            <span 
              v-else-if="item.contact" 
              class="text-xs bg-green-50 text-green-700 px-2 py-1 rounded"
            >
              📞 {{ item.contact }}
            </span>
          </div>
          
          <p class="text-sm text-slate-500 leading-snug">
            {{ item.description }}
          </p>
        </li>
      </ul>
    </div>
  </div>
</template>