import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

// Import global styles (Tailwind CSS)
// Note: The CSS file location may vary based on your setup.
// If using the default Vue CLI setup, it might be './assets/main.css'
// If you created a custom setup, adjust the path accordingly.
import './style.css'

// Create Vue application instance
const app = createApp(App)

// Register plugins
app.use(router)

// Mount the application to the DOM
app.mount('#app')