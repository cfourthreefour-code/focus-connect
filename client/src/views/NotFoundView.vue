<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="max-w-md mx-auto text-center py-12">
    <h1 class="text-6xl font-bold text-text-tertiary">404</h1>
    <h2 class="mt-4 text-xl font-semibold text-text-primary">Page Not Found</h2>
    <p class="mt-2 text-text-secondary">
      The page you're looking for doesn't exist or has been moved.
    </p>

    <RouterLink 
      to="/" 
      class="mt-6 inline-block px-4 py-2 bg-fiori-blue text-white font-medium rounded-md hover:bg-fiori-blue-dark transition-colors"
    >
      Go to Dashboard
    </RouterLink>
  </div>
</template>
