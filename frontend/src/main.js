import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import './assets/styles/main.css'
import { installI18n } from './i18n'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.mount('#app')
installI18n()
