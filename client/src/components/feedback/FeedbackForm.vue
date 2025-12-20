<script setup>
import { ref, computed } from 'vue'
import { submitFeedback } from '@/services/api'

const categories = [
  { value: 'operations', label: 'Operations & Processes' },
  { value: 'wellbeing', label: 'Staff Wellbeing' },
  { value: 'safety', label: 'Safety Concerns' },
  { value: 'resources', label: 'Resource Needs' },
  { value: 'clients', label: 'Client Services' },
  { value: 'general', label: 'General Suggestions' }
]

const category = ref('')
const subject = ref('')
const message = ref('')
const isAnonymous = ref(false)
const isSubmitting = ref(false)
const error = ref('')

const emit = defineEmits(['success'])

const isValid = computed(() => {
  return category.value &&
    subject.value.length >= 5 &&
    message.value.length >= 20
})

const subjectCount = computed(() => subject.value.length)
const messageCount = computed(() => message.value.length)

async function handleSubmit() {
  if (!isValid.value || isSubmitting.value) return

  isSubmitting.value = true
  error.value = ''

  try {
    await submitFeedback({
      category: category.value,
      subject: subject.value,
      message: message.value,
      isAnonymous: isAnonymous.value
    })
    emit('success')
  } catch (err) {
    error.value = err.message || 'Failed to submit feedback. Please try again.'
    console.error('Feedback submission error:', err)
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <form @submit.prevent="handleSubmit" class="space-y-6">
    <!-- Category Selection -->
    <div>
      <label class="block text-sm font-medium text-text-primary mb-1">
        Category <span class="text-error">*</span>
      </label>
      <select
        v-model="category"
        class="w-full px-3 py-2 border border-border rounded-md bg-white text-text-primary
               focus:ring-2 focus:ring-fiori-blue focus:border-fiori-blue"
      >
        <option value="">Select a category</option>
        <option v-for="cat in categories" :key="cat.value" :value="cat.value">
          {{ cat.label }}
        </option>
      </select>
    </div>

    <!-- Subject -->
    <div>
      <label class="block text-sm font-medium text-text-primary mb-1">
        Subject <span class="text-error">*</span>
      </label>
      <input
        v-model="subject"
        type="text"
        maxlength="100"
        placeholder="Brief summary of your feedback"
        class="w-full px-3 py-2 border border-border rounded-md
               focus:ring-2 focus:ring-fiori-blue focus:border-fiori-blue
               placeholder-text-tertiary"
      />
      <p class="mt-1 text-xs text-text-tertiary">
        {{ subjectCount }}/100 characters
        <span v-if="subjectCount > 0 && subjectCount < 5" class="text-warning">
          (minimum 5 required)
        </span>
      </p>
    </div>

    <!-- Message -->
    <div>
      <label class="block text-sm font-medium text-text-primary mb-1">
        Your Feedback <span class="text-error">*</span>
      </label>
      <textarea
        v-model="message"
        rows="6"
        maxlength="2000"
        placeholder="Share your observations, suggestions, or concerns..."
        class="w-full px-3 py-2 border border-border rounded-md
               focus:ring-2 focus:ring-fiori-blue focus:border-fiori-blue
               placeholder-text-tertiary resize-none"
      ></textarea>
      <p class="mt-1 text-xs text-text-tertiary">
        {{ messageCount }}/2000 characters
        <span v-if="messageCount > 0 && messageCount < 20" class="text-warning">
          (minimum 20 required)
        </span>
      </p>
    </div>

    <!-- Anonymous Toggle -->
    <div class="bg-gray-50 rounded-lg p-4 border border-border-light">
      <div class="flex items-start">
        <div class="flex items-center h-5">
          <input
            v-model="isAnonymous"
            type="checkbox"
            id="anonymous"
            class="h-4 w-4 text-fiori-blue border-border rounded focus:ring-fiori-blue"
          />
        </div>
        <div class="ml-3">
          <label for="anonymous" class="font-medium text-text-primary">
            Submit anonymously
          </label>
          <p class="text-sm text-text-secondary mt-1">
            Your identity will not be recorded or stored.
            This is guaranteed by the system architecture, not just policy.
          </p>
        </div>
      </div>
    </div>

    <!-- Error Message -->
    <div v-if="error" class="bg-error-light border border-error/20 rounded-md p-3">
      <p class="text-sm text-error">{{ error }}</p>
    </div>

    <!-- Submit Button -->
    <button
      type="submit"
      :disabled="!isValid || isSubmitting"
      class="w-full py-3 px-4 rounded-md font-medium text-white
             bg-fiori-blue hover:bg-fiori-blue-dark
             disabled:bg-gray-300 disabled:cursor-not-allowed
             transition-colors"
    >
      <span v-if="isSubmitting">Submitting...</span>
      <span v-else>Submit Feedback</span>
    </button>
  </form>
</template>