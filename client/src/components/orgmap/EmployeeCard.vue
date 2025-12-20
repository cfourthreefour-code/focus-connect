<script setup>
import { computed } from 'vue'

const props = defineProps({
    employee: { type: Object, required: true }
})

const emit = defineEmits(['close'])

const expertiseTags = computed(() => {
    if (!props.employee.expertise) return []
    return props.employee.expertise.split(',').map(t => t.trim()).filter(Boolean)
})

const locationLabel = computed(() => {
    const locations = {
        dublin: 'Dublin',
        cork: 'Cork',
        limerick: 'Limerick',
        galway: 'Galway',
        waterford: 'Waterford',
        sligo: 'Sligo'
    }
    return locations[props.employee.location] || props.employee.location
})

const entityLabel = computed(() => {
    return props.employee.entity === 'clg' 
        ? 'Focus Ireland CLG' 
        : 'Focus Housing Association'
})

const initials = computed(() => {
    const parts = props.employee.name.split(' ')
    if (parts.length >= 2) {
        return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
    }
    return props.employee.name.substring(0, 2).toUpperCase()
})
</script>

<template>
  <div class="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
    <!-- Header with avatar -->
    <div class="p-5 border-b border-gray-100">
      <div class="flex items-start justify-between">
        <div class="flex items-center gap-4">
          <!-- Avatar -->
          <div 
            v-if="employee.avatar_url"
            class="w-14 h-14 rounded-full overflow-hidden bg-gray-100"
          >
            <img :src="employee.avatar_url" :alt="employee.name" class="w-full h-full object-cover" />
          </div>
          <div 
            v-else 
            class="w-14 h-14 rounded-full flex items-center justify-center text-lg font-semibold"
            :class="employee.entity === 'clg' 
              ? 'bg-emerald-100 text-emerald-700' 
              : 'bg-blue-100 text-blue-700'"
          >
            {{ initials }}
          </div>

          <div>
            <h3 class="text-lg font-semibold text-gray-900">{{ employee.name }}</h3>
            <p class="text-gray-600">{{ employee.role }}</p>
          </div>
        </div>

        <button @click="emit('close')" class="text-gray-400 hover:text-gray-500">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <!-- Entity & Department badges -->
      <div class="mt-3 flex flex-wrap gap-2">
        <span 
          class="inline-block px-2 py-0.5 text-xs font-medium rounded"
          :class="employee.entity === 'clg' 
            ? 'bg-emerald-100 text-emerald-700' 
            : 'bg-blue-100 text-blue-700'"
        >
          {{ entityLabel }}
        </span>
        <span class="inline-block px-2 py-0.5 text-xs font-medium rounded bg-gray-100 text-gray-600">
          {{ employee.department_name }}
        </span>
      </div>
    </div>

    <!-- Contact Info -->
    <div class="p-5 space-y-3">
      <!-- Location -->
      <div v-if="employee.location" class="flex items-center gap-3 text-sm">
        <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        <span class="text-gray-700">{{ locationLabel }} Office</span>
      </div>

      <!-- Email -->
      <div v-if="employee.email" class="flex items-center gap-3 text-sm">
        <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
        <a 
          :href="`mailto:${employee.email}`"
          class="text-blue-600 hover:text-blue-700 hover:underline"
        >
          {{ employee.email }}
        </a>
      </div>

      <!-- Phone -->
      <div v-if="employee.phone" class="flex items-center gap-3 text-sm">
        <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
        <a 
          :href="`tel:${employee.phone}`"
          class="text-blue-600 hover:text-blue-700 hover:underline"
        >
          {{ employee.phone }}
        </a>
      </div>
    </div>

    <!-- Expertise Tags -->
    <div v-if="expertiseTags.length" class="px-5 pb-5">
      <p class="text-xs text-gray-500 uppercase tracking-wide mb-2">Expertise</p>
      <div class="flex flex-wrap gap-1.5">
        <span 
          v-for="tag in expertiseTags" 
          :key="tag"
          class="inline-block px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-600"
        >
          {{ tag }}
        </span>
      </div>
    </div>

    <!-- Action Buttons -->
    <div class="px-5 pb-5 flex gap-2">
      <a 
        v-if="employee.email"
        :href="`mailto:${employee.email}`"
        class="flex-1 py-2 px-4 bg-blue-600 text-white text-sm font-medium rounded-lg text-center hover:bg-blue-700 transition-colors"
      >
        Send Email
      </a>
      <a 
        v-if="employee.phone"
        :href="`tel:${employee.phone}`"
        class="py-2 px-4 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg text-center hover:bg-gray-50 transition-colors"
      >
        Call
      </a>
    </div>
  </div>
</template>
