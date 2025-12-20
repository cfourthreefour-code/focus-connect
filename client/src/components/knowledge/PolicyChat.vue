<script setup>
import { ref, nextTick } from 'vue'
import { askPolicyQuestion } from '@/services/api'
import PolicyMessage from './PolicyMessage.vue'
import SuggestedQuestions from './SuggestedQuestions.vue'

const messages = ref([])
const inputText = ref('')
const isLoading = ref(false)
const chatContainer = ref(null)

async function sendMessage(text = null) {
  const question = text || inputText.value.trim()
  if (!question || isLoading.value) return

  // Clear input
  inputText.value = ''

  // Add user message
  messages.value.push({
    role: 'user',
    content: question
  })

  // Scroll to bottom
  await nextTick()
  scrollToBottom()

  // Send to API
  isLoading.value = true

  try {
    const response = await askPolicyQuestion(question)
    
    messages.value.push({
      role: 'assistant',
      content: response.answer,
      sources: response.sources,
      processingTime: response.processingTime
    })
  } catch (error) {
    messages.value.push({
      role: 'assistant',
      content: 'Sorry, I encountered an error processing your question. Please try again.'
    })
  } finally {
    isLoading.value = false
    await nextTick()
    scrollToBottom()
  }
}

function scrollToBottom() {
  if (chatContainer.value) {
    chatContainer.value.scrollTop = chatContainer.value.scrollHeight
  }
}

function handleSuggestionSelect(question) {
  sendMessage(question)
}

function handleKeydown(e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault()
    sendMessage()
  }
}
</script>

<template>
  <div class="flex flex-col h-[600px] bg-white rounded-lg border border-border-light">
    <!-- Chat Messages -->
    <div ref="chatContainer" class="flex-1 overflow-y-auto p-4 space-y-4">
      <!-- Empty state -->
      <div v-if="messages.length === 0" class="h-full flex flex-col items-center justify-center">
        <div class="w-16 h-16 bg-fiori-blue-light rounded-full flex items-center justify-center mb-4">
          <svg class="w-8 h-8 text-fiori-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                  d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h3 class="text-lg font-medium text-text-primary mb-2">Policy Assistant</h3>
        <p class="text-text-secondary text-center max-w-sm mb-6">
          Ask me questions about Focus Ireland policies and procedures. I'll help you find the information you need.
        </p>
        <SuggestedQuestions @select="handleSuggestionSelect" />
      </div>

      <!-- Messages -->
      <PolicyMessage 
        v-for="(message, index) in messages" 
        :key="index" 
        :message="message" 
      />

      <!-- Loading indicator -->
      <div v-if="isLoading" class="flex justify-start">
        <div class="bg-gray-100 rounded-lg px-4 py-3">
          <div class="flex items-center space-x-2">
            <div class="w-2 h-2 bg-fiori-blue rounded-full animate-bounce"></div>
            <div class="w-2 h-2 bg-fiori-blue rounded-full animate-bounce" style="animation-delay: 0.1s"></div>
            <div class="w-2 h-2 bg-fiori-blue rounded-full animate-bounce" style="animation-delay: 0.2s"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- Input Area -->
    <div class="border-t border-border-light p-4">
      <div class="flex space-x-2">
        <input
          v-model="inputText"
          @keydown="handleKeydown"
          type="text"
          placeholder="Ask a question about policies..."
          :disabled="isLoading"
          class="flex-1 px-4 py-2 border border-border rounded-md
                 focus:ring-2 focus:ring-fiori-blue focus:border-fiori-blue
                 disabled:bg-gray-50 disabled:cursor-not-allowed"
        />
        <button
          @click="sendMessage()"
          :disabled="!inputText.trim() || isLoading"
          class="px-4 py-2 bg-fiori-blue text-white rounded-md
                 hover:bg-fiori-blue-dark transition-colors
                 disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                  d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
        </button>
      </div>
      <p class="mt-2 text-xs text-text-tertiary text-center">
        AI assistant - always verify critical decisions with your supervisor
      </p>
    </div>
  </div>
</template>