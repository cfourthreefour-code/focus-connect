<script setup>
import { ref, onMounted, computed } from 'vue'
import { getOrgStructure, searchOrgStructure } from '@/services/api'
import OrgChart from '@/components/orgmap/OrgChart.vue'
import EmployeeCard from '@/components/orgmap/EmployeeCard.vue'
import SearchFilter from '@/components/orgmap/SearchFilter.vue'

const orgData = ref(null)
const selectedEmployee = ref(null)
const selectedDepartment = ref(null)
const searchResults = ref(null)
const isLoading = ref(true)
const isSearching = ref(false)
const error = ref('')

const activeFilters = ref({
    entity: '',
    location: ''
})

onMounted(async () => {
    await loadOrgData()
})

async function loadOrgData() {
    isLoading.value = true
    error.value = ''
    try {
        const data = await getOrgStructure()
        orgData.value = data.entities
    } catch (err) {
        console.error('Failed to load org structure:', err)
        error.value = 'Failed to load organization data'
    } finally {
        isLoading.value = false
    }
}

async function handleSearch(query) {
    if (!query || query.length < 2) {
        searchResults.value = null
        return
    }

    isSearching.value = true
    try {
        const results = await searchOrgStructure(query, activeFilters.value)
        searchResults.value = results
    } catch (err) {
        console.error('Search failed:', err)
    } finally {
        isSearching.value = false
    }
}

function handleFilterChange(filters) {
    activeFilters.value = filters
}

function selectEmployee(employee) {
    selectedEmployee.value = employee
    selectedDepartment.value = null
}

function selectDepartment(dept) {
    selectedDepartment.value = dept
    selectedEmployee.value = null
}

function clearSelection() {
    selectedEmployee.value = null
    selectedDepartment.value = null
    searchResults.value = null
}

const locations = ['dublin', 'cork', 'limerick', 'galway', 'waterford', 'sligo']
</script>

<template>
  <div class="max-w-7xl mx-auto">
    <!-- Header -->
    <div class="mb-6">
      <h1 class="text-2xl font-bold text-gray-900">Organisation Map</h1>
      <p class="mt-1 text-gray-600">
        Explore Focus Ireland's structure and find the right people to contact.
      </p>
    </div>

    <!-- Search and Filters -->
    <SearchFilter
      :locations="locations"
      :is-searching="isSearching"
      @search="handleSearch"
      @filter-change="handleFilterChange"
    />

    <!-- Error State -->
    <div v-if="error" class="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
      <p class="text-red-700">{{ error }}</p>
      <button @click="loadOrgData" class="mt-2 text-red-600 underline text-sm">
        Try again
      </button>
    </div>

    <!-- Loading State -->
    <div v-if="isLoading" class="flex items-center justify-center py-16">
      <div class="text-center">
        <div class="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
        <p class="mt-3 text-gray-500">Loading organisation structure...</p>
      </div>
    </div>

    <!-- Main Content -->
    <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Left Column: Tree or Search Results -->
      <div class="lg:col-span-2">
        <!-- Search Results -->
        <div v-if="searchResults" class="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div class="flex items-center justify-between mb-4">
            <h2 class="font-semibold text-gray-900">Search Results</h2>
            <button 
              @click="clearSelection"
              class="text-sm text-blue-600 hover:text-blue-700"
            >
              Clear search
            </button>
          </div>

          <!-- Employee Results -->
          <div v-if="searchResults.employees?.length" class="mb-6">
            <h3 class="text-sm font-medium text-gray-500 mb-2">
              People ({{ searchResults.employees.length }})
            </h3>
            <div class="space-y-2">
              <button
                v-for="emp in searchResults.employees"
                :key="emp.id"
                @click="selectEmployee(emp)"
                class="w-full text-left p-3 rounded-lg border border-gray-100 hover:border-blue-200 hover:bg-blue-50 transition-colors"
                :class="{ 'border-blue-400 bg-blue-50': selectedEmployee?.id === emp.id }"
              >
                <p class="font-medium text-gray-900">{{ emp.name }}</p>
                <p class="text-sm text-gray-500">{{ emp.role }} · {{ emp.department_name }}</p>
              </button>
            </div>
          </div>

          <!-- Department Results -->
          <div v-if="searchResults.departments?.length">
            <h3 class="text-sm font-medium text-gray-500 mb-2">
              Departments ({{ searchResults.departments.length }})
            </h3>
            <div class="space-y-2">
              <button
                v-for="dept in searchResults.departments"
                :key="dept.id"
                @click="selectDepartment(dept)"
                class="w-full text-left p-3 rounded-lg border border-gray-100 hover:border-blue-200 hover:bg-blue-50 transition-colors"
                :class="{ 'border-blue-400 bg-blue-50': selectedDepartment?.id === dept.id }"
              >
                <p class="font-medium text-gray-900">{{ dept.name }}</p>
                <p class="text-sm text-gray-500">{{ dept.entity === 'clg' ? 'Focus Ireland CLG' : 'Focus Housing' }}</p>
              </button>
            </div>
          </div>

          <!-- No Results -->
          <div v-if="!searchResults.employees?.length && !searchResults.departments?.length" class="text-center py-8">
            <p class="text-gray-500">No results found. Try a different search term.</p>
          </div>
        </div>

        <!-- Org Tree -->
        <div v-else>
          <OrgChart
            :entities="orgData"
            :selected-employee="selectedEmployee"
            :selected-department="selectedDepartment"
            @select-employee="selectEmployee"
            @select-department="selectDepartment"
          />
        </div>
      </div>

      <!-- Right Column: Details Panel -->
      <div class="lg:col-span-1">
        <!-- Employee Details -->
        <EmployeeCard
          v-if="selectedEmployee"
          :employee="selectedEmployee"
          @close="clearSelection"
        />

        <!-- Department Details -->
        <div v-else-if="selectedDepartment" class="bg-white rounded-lg shadow-sm border border-gray-200 p-5">
          <div class="flex items-start justify-between mb-4">
            <div>
              <span 
                class="inline-block px-2 py-0.5 text-xs font-medium rounded mb-2"
                :class="selectedDepartment.entity === 'clg' 
                  ? 'bg-emerald-100 text-emerald-700' 
                  : 'bg-blue-100 text-blue-700'"
              >
                {{ selectedDepartment.entity === 'clg' ? 'Focus Ireland CLG' : 'Focus Housing' }}
              </span>
              <h3 class="text-lg font-semibold text-gray-900">
                {{ selectedDepartment.name }}
              </h3>
            </div>
            <button @click="clearSelection" class="text-gray-400 hover:text-gray-500">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <p v-if="selectedDepartment.description" class="text-gray-600 text-sm">
            {{ selectedDepartment.description }}
          </p>
        </div>

        <!-- Empty State -->
        <div v-else class="bg-gray-50 rounded-lg border-2 border-dashed border-gray-200 p-6 text-center">
          <svg class="w-10 h-10 text-gray-300 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          <p class="text-gray-500 text-sm">
            Select a person or department to view details
          </p>
        </div>
      </div>
    </div>

    <!-- Legend -->
    <div class="mt-8 flex flex-wrap items-center gap-6 text-sm text-gray-500">
      <div class="flex items-center gap-2">
        <span class="w-3 h-3 rounded bg-emerald-500"></span>
        <span>Focus Ireland CLG (Services & Advocacy)</span>
      </div>
      <div class="flex items-center gap-2">
        <span class="w-3 h-3 rounded bg-blue-500"></span>
        <span>Focus Housing Association CLG</span>
      </div>
    </div>
  </div>
</template>
