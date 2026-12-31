import { createApp } from 'vue'
import '@/assets/main.css'
import App from '@/App.vue'
import { initTheme } from '@/composables/useTheme'
import { vReveal } from '@/directives/vReveal'
import { vMagnetic } from '@/directives/vMagnetic'

initTheme()

const app = createApp(App)
app.directive('reveal', vReveal)
app.directive('magnetic', vMagnetic)
app.mount('#app')
