<script setup>
import { ref } from 'vue'

const props = defineProps({
    entities: { type: Array, default: () => [] },
    selectedEmployee: { type: Object, default: null },
    selectedDepartment: { type: Object, default: null }
})

const emit = defineEmits(['select-employee', 'select-department'])

// track which nodes are expanded
const expandedNodes = ref(new Set(['clg', 'housing']))

function toggleNode(nodeId) {
    if (expandedNodes.value.has(nodeId)) {
        expandedNodes.value.delete(nodeId)
    } else {
        expandedNodes.value.add(nodeId)
    }
}

function isExpanded(nodeId) {
    return expandedNodes.value.has(nodeId)
}

function getEntityColor(entityId) {
    return entityId === 'clg' 
        ? 'border-emerald-400 bg-emerald-50' 
        : 'border-blue-400 bg-blue-50'
}

function getEntityAccent(entityId) {
    return entityId === 'clg' ? 'bg-emerald-500' : 'bg-blue-500'
}
</script>

<template>
  <div class="space-y-4">
    <!-- Entity Level -->
    <div 
      v-for="entity in entities" 
      :key="entity.id"
      class="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden"
    >
      <!-- Entity Header -->
      <button
        @click="toggleNode(entity.id)"
        class="w-full flex items-center gap-3 p-4 text-left hover:bg-gray-50 transition-colors"
      >
        <span :class="['w-1 h-8 rounded-full', getEntityAccent(entity.id)]"></span>
        <div class="flex-1">
          <h2 class="font-semibold text-gray-900">{{ entity.name }}</h2>
          <p class="text-sm text-gray-500">{{ entity.description }}</p>
        </div>
        <svg 
          class="w-5 h-5 text-gray-400 transition-transform"
          :class="{ 'rotate-180': isExpanded(entity.id) }"
          fill="none" stroke="currentColor" viewBox="0 0 24 24"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      <!-- Departments -->
      <div v-if="isExpanded(entity.id)" class="border-t border-gray-100">
        <div 
          v-for="dept in entity.departments" 
          :key="dept.id"
          class="border-b border-gray-50 last:border-b-0"
        >
          <!-- Department Header -->
          <div class="flex items-center">
            <button
              v-if="dept.subdepartments?.length || dept.employees?.length"
              @click="toggleNode(`dept-${dept.id}`)"
              class="p-3 text-gray-400 hover:text-gray-600"
            >
              <svg 
                class="w-4 h-4 transition-transform"
                :class="{ 'rotate-90': isExpanded(`dept-${dept.id}`) }"
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <div v-else class="w-10"></div>

            <button
              @click="emit('select-department', dept)"
              class="flex-1 py-3 pr-4 text-left hover:bg-gray-50 transition-colors"
              :class="{ 'bg-blue-50': selectedDepartment?.id === dept.id }"
            >
              <span class="font-medium text-gray-800">{{ dept.name }}</span>
              <span v-if="dept.employees?.length" class="ml-2 text-xs text-gray-400">
                ({{ dept.employees.length }} people)
              </span>
            </button>
          </div>

          <!-- Subdepartments & Employees -->
          <div 
            v-if="isExpanded(`dept-${dept.id}`)"
            class="pl-10 bg-gray-50/50"
          >
            <!-- Subdepartments -->
            <div 
              v-for="sub in dept.subdepartments" 
              :key="sub.id"
              class="border-b border-gray-100 last:border-b-0"
            >
              <div class="flex items-center">
                <button
                  v-if="sub.employees?.length"
                  @click="toggleNode(`sub-${sub.id}`)"
                  class="p-2 text-gray-400 hover:text-gray-600"
                >
                  <svg 
                    class="w-3 h-3 transition-transform"
                    :class="{ 'rotate-90': isExpanded(`sub-${sub.id}`) }"
                    fill="none" stroke="currentColor" viewBox="0 0 24 24"
                  >
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
                <div v-else class="w-7"></div>

                <button
                  @click="emit('select-department', sub)"
                  class="flex-1 py-2 pr-4 text-left text-sm hover:bg-gray-100 transition-colors"
                  :class="{ 'bg-blue-100': selectedDepartment?.id === sub.id }"
                >
                  <span class="text-gray-700">{{ sub.name }}</span>
                  <span v-if="sub.employees?.length" class="ml-2 text-xs text-gray-400">
                    ({{ sub.employees.length }})
                  </span>
                </button>
              </div>

              <!-- Subdepartment Employees -->
              <div 
                v-if="isExpanded(`sub-${sub.id}`) && sub.employees?.length"
                class="pl-7 pb-2"
              >
                <button
                  v-for="emp in sub.employees"
                  :key="emp.id"
                  @click="emit('select-employee', emp)"
                  class="block w-full py-1.5 px-3 text-left text-sm rounded hover:bg-gray-100 transition-colors"
                  :class="{ 'bg-blue-100': selectedEmployee?.id === emp.id }"
                >
                  <span class="text-gray-800">{{ emp.name }}</span>
                  <span class="text-gray-400 text-xs ml-1">— {{ emp.role }}</span>
                </button>
              </div>
            </div>

            <!-- Department Direct Employees (no subdepartment) -->
            <div 
              v-if="dept.employees?.length && !dept.subdepartments?.length"
              class="py-2"
            >
              <button
                v-for="emp in dept.employees"
                :key="emp.id"
                @click="emit('select-employee', emp)"
                class="block w-full py-1.5 px-3 text-left text-sm rounded hover:bg-gray-100 transition-colors"
                :class="{ 'bg-blue-100': selectedEmployee?.id === emp.id }"
              >
                <span class="text-gray-800">{{ emp.name }}</span>
                <span class="text-gray-400 text-xs ml-1">— {{ emp.role }}</span>
              </button>
            </div>

            <!-- Employees under departments with subdepartments (direct reports) -->
            <div 
              v-if="dept.employees?.length && dept.subdepartments?.length"
              class="border-t border-gray-100 py-2"
            >
              <p class="px-3 py-1 text-xs text-gray-400 uppercase tracking-wide">Direct Reports</p>
              <button
                v-for="emp in dept.employees"
                :key="emp.id"
                @click="emit('select-employee', emp)"
                class="block w-full py-1.5 px-3 text-left text-sm rounded hover:bg-gray-100 transition-colors"
                :class="{ 'bg-blue-100': selectedEmployee?.id === emp.id }"
              >
                <span class="text-gray-800">{{ emp.name }}</span>
                <span class="text-gray-400 text-xs ml-1">— {{ emp.role }}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <div v-if="!entities?.length" class="text-center py-12">
      <p class="text-gray-500">No organization data available.</p>
    </div>
  </div>
</template>
