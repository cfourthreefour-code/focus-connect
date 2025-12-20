<script setup>
import { ref } from 'vue'
import FeedbackForm from '@/components/feedback/FeedbackForm.vue'

const isSubmitted = ref(false)

function handleSuccess() {
  isSubmitted.value = true
}

function handleNewFeedback() {
  isSubmitted.value = false
}
</script>

<template>
  <div class="max-w-2xl mx-auto">
    <!-- Page Header -->
    <div class="mb-6">
      <h1 class="text-2xl font-bold text-text-primary">Frontline Voice</h1>
      <p class="mt-1 text-text-secondary">
        Share your feedback, insights, and suggestions. Your voice matters.
      </p>
    </div>

    <!-- Success State -->
    <div v-if="isSubmitted" class="bg-white rounded-lg shadow-card border border-border-light p-8 text-center">
      <!-- Success Icon -->
      <div class="mx-auto w-16 h-16 bg-success-light rounded-full flex items-center justify-center mb-4">
        <svg class="w-8 h-8 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
        </svg>
      </div>

      <h2 class="text-xl font-semibold text-text-primary">Thank You!</h2>
      <p class="mt-2 text-text-secondary">
        Your feedback has been submitted successfully. We appreciate you taking the time to share your thoughts.
      </p>
      <p class="mt-4 text-sm text-text-tertiary">
        All feedback is reviewed by leadership and helps improve our organization.
      </p>

      <button
        @click="handleNewFeedback"
        class="mt-6 px-4 py-2 bg-fiori-blue text-white font-medium rounded-md
               hover:bg-fiori-blue-dark transition-colors"
      >
        Submit Another
      </button>
    </div>

    <!-- Feedback Form -->
    <div v-else class="bg-white rounded-lg shadow-card border border-border-light p-6">
      <!-- Info Banner -->
      <div class="mb-6 p-4 bg-fiori-blue-light rounded-lg border border-fiori-blue/20">
        <div class="flex">
          <svg class="w-5 h-5 text-fiori-blue mt-0.5" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd" />
          </svg>
          <div class="ml-3">
            <h3 class="text-sm font-medium text-fiori-blue-dark">Your feedback is valued</h3>
            <p class="mt-1 text-sm text-fiori-blue-dark/80">
              Whether it's an operational improvement, a concern, or a suggestion—we want to hear from you.
              Anonymous submissions are truly anonymous; no identifying information is stored.
            </p>
          </div>
        </div>
      </div>

      <FeedbackForm @success="handleSuccess" />
    </div>
  </div>
</template>