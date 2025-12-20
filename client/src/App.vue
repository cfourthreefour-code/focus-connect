<script setup>
import { RouterView, RouterLink, useRoute } from 'vue-router'
import { computed } from 'vue'

const route = useRoute()

// Navigation items for the sidebar/mobile menu
const navItems = [
  { path: '/', name: 'Dashboard', icon: 'home' },
  { path: '/feedback', name: 'Frontline Voice', icon: 'message' },
  { path: '/knowledge', name: 'Knowledge Hub', icon: 'book' },
  { path: '/values', name: 'Values in Action', icon: 'star' },
  { path: '/wellbeing', name: 'Wellbeing Center', icon: 'heart' },
  { path: '/org-map', name: 'Org Map', icon: 'users' }
]

// Check if a nav item is active
function isActive(path) {
  return route.path === path
}
</script>

<template>
  <div class="min-h-screen bg-background">
    <header class="fixed top-0 left-0 right-0 h-14 bg-shell text-white z-50 shadow-md">
      <div class="h-full px-4 flex items-center justify-between">
        <RouterLink to="/" class="flex items-center space-x-3">
          <div class="w-8 h-8 bg-focus-green rounded-md flex items-center justify-center">
            <span class="text-white font-bold text-sm">FI</span>
          </div>
          <span class="text-lg font-semibold">Focus Connect</span>
        </RouterLink>
        
        <nav class="hidden lg:flex items-center space-x-1">
          <RouterLink
            v-for="item in navItems"
            :key="item.path"
            :to="item.path"
            class="px-3 py-2 rounded-md text-sm font-medium transition-colors"
            :class="isActive(item.path) 
              ? 'bg-shell-dark text-white' 
              : 'text-gray-300 hover:bg-shell-dark hover:text-white'"
          >
            {{ item.name }}
          </RouterLink>
        </nav>
        
        <button 
          class="lg:hidden p-2 rounded-md hover:bg-shell-dark transition-colors"
          aria-label="Open menu"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </header>
    
    <aside class="fixed top-14 left-0 w-64 h-[calc(100vh-3.5rem)] bg-white border-r border-border hidden lg:block overflow-y-auto">
      <nav class="p-4 space-y-1">
        <RouterLink
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          class="flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors"
          :class="isActive(item.path)
            ? 'bg-fiori-blue-light text-fiori-blue'
            : 'text-text-secondary hover:bg-gray-100 hover:text-text-primary'"
        >
          <span class="w-5 h-5 mr-3">
            <svg v-if="item.icon === 'home'" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            <svg v-else-if="item.icon === 'message'" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            <svg v-else-if="item.icon === 'book'" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            <svg v-else-if="item.icon === 'star'" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
            <svg v-else-if="item.icon === 'heart'" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            <svg v-else-if="item.icon === 'users'" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </span>
          {{ item.name }}
        </RouterLink>
      </nav>
      
      <div class="absolute bottom-0 left-0 right-0 p-4 border-t border-border-light">
        <p class="text-xs text-text-tertiary text-center">
          Focus Connect v1.0
        </p>
      </div>
    </aside>
    
    <main class="pt-14 lg:pl-64">
      <div class="p-6">
        <RouterView />
      </div>
    </main>
  </div>
</template>