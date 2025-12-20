<script setup>
import { ref } from 'vue'
import { createHonour } from '@/services/api'

const emit = defineEmits(['refresh'])

// form state
const receiverName = ref('')
const valueTag = ref('')
const message = ref('')
const senderName = ref('')
const isAnonymous = ref(false)
const isSubmitting = ref(false)
const successMsg = ref('')
const errorMsg = ref('')

// Focus Ireland values
const valueOptions = [
  { value: 'dignity', label: 'Dignity' },
  { value: 'quality', label: 'Quality' },
  { value: 'social_justice', label: 'Social Justice' },
  { value: 'empowerment', label: 'Empowerment' }
]

async function handleSubmit() {
  // check required fields
  if (!receiverName.value || !valueTag.value || !message.value) {
    errorMsg.value = 'Please fill in all required fields'
    return
  }
  
  isSubmitting.value = true
  errorMsg.value = ''
  successMsg.value = ''
  
  try {
    await createHonour({
      senderName: isAnonymous.value ? 'A colleague' : (senderName.value || 'A colleague'),
      receiverName: receiverName.value,
      valueTag: valueTag.value,
      message: message.value
    })
    
    successMsg.value = 'Recognition sent!'
    
    // clear form
    receiverName.value = ''
    valueTag.value = ''
    message.value = ''
    senderName.value = ''
    isAnonymous.value = false
    
    // tell parent to refresh list
    emit('refresh')
    
    // hide success message after 3 sec
    setTimeout(() => { successMsg.value = '' }, 3000)
    
  } catch (err) {
    console.error('submit error:', err)
    errorMsg.value = err.message || 'Failed to send recognition'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <form @submit.prevent="handleSubmit" class="space-y-4">
    <!-- sender name -->
    <div>
      <label class="block text-sm font-medium text-text-primary mb-1">
        Your Name
      </label>
      <input
        v-model="senderName"
        type="text"
        placeholder="Leave blank to be anonymous"
        :disabled="isAnonymous"
        class="w-full px-3 py-2 border border-border rounded-md
               focus:ring-2 focus:ring-fiori-blue focus:border-fiori-blue
               disabled:bg-gray-100 disabled:text-text-tertiary"
      />
    </div>
    
    <!-- anonymous option -->
    <div class="flex items-center">
      <input
        v-model="isAnonymous"
        type="checkbox"
        id="anon-check"
        class="h-4 w-4 text-fiori-blue border-border rounded"
      />
      <label for="anon-check" class="ml-2 text-sm text-text-secondary">
        Send anonymously
      </label>
    </div>
    
    <!-- receiver name -->
    <div>
      <label class="block text-sm font-medium text-text-primary mb-1">
        Who are you recognising? <span class="text-error">*</span>
      </label>
      <input
        v-model="receiverName"
        type="text"
        placeholder="Colleague's name or team"
        class="w-full px-3 py-2 border border-border rounded-md
               focus:ring-2 focus:ring-fiori-blue focus:border-fiori-blue"
      />
    </div>
    
    <!-- value selection -->
    <div>
      <label class="block text-sm font-medium text-text-primary mb-1">
        Which value did they demonstrate? <span class="text-error">*</span>
      </label>
      <select
        v-model="valueTag"
        class="w-full px-3 py-2 border border-border rounded-md bg-white
               focus:ring-2 focus:ring-fiori-blue focus:border-fiori-blue"
      >
        <option value="">Select a value</option>
        <option v-for="opt in valueOptions" :key="opt.value" :value="opt.value">
          {{ opt.label }}
        </option>
      </select>
    </div>
    
    <!-- message -->
    <div>
      <label class="block text-sm font-medium text-text-primary mb-1">
        Tell us what they did <span class="text-error">*</span>
      </label>
      <textarea
        v-model="message"
        rows="4"
        placeholder="Describe how they demonstrated this value..."
        class="w-full px-3 py-2 border border-border rounded-md resize-none
               focus:ring-2 focus:ring-fiori-blue focus:border-fiori-blue"
      ></textarea>
    </div>
    
    <!-- error -->
    <div v-if="errorMsg" class="p-3 bg-error-light text-error text-sm rounded-md">
      {{ errorMsg }}
    </div>
    
    <!-- success -->
    <div v-if="successMsg" class="p-3 bg-success-light text-success text-sm rounded-md">
      {{ successMsg }}
    </div>
    
    <!-- submit -->
    <button
      type="submit"
      :disabled="isSubmitting"
      class="w-full py-2 px-4 bg-fiori-blue text-white font-medium rounded-md
             hover:bg-fiori-blue-dark transition-colors
             disabled:bg-gray-300 disabled:cursor-not-allowed"
    >
      {{ isSubmitting ? 'Sending...' : 'Send Recognition' }}
    </button>
  </form>
</template>