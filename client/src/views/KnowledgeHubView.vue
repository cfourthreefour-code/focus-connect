<script setup>
import PolicyChat from '@/components/knowledge/PolicyChat.vue'
</script>

<template>
  <div class="max-w-4xl mx-auto">
    <!-- Page Header -->
    <div class="mb-6">
      <h1 class="text-2xl font-bold text-text-primary">Knowledge Hub</h1>
      <p class="mt-1 text-text-secondary">
        Ask questions about Focus Ireland policies and procedures in plain language.
      </p>
    </div>

    <!-- Chat Interface -->
    <PolicyChat />
  </div>
</template>
