import { createApp } from 'vue'
import { createNotivue } from 'notivue'
import { createPinia } from 'pinia'
import './style.css'
import 'notivue/notification.css' // Only needed if using built-in notifications
import 'notivue/animations.css' // Only needed if using built-in animations
import App from './App.vue'
import router from './router'
import piniaPersist from 'pinia-plugin-persistedstate'


const notivue = createNotivue(/* options */)
const app = createApp(App)
const pinia = createPinia()
pinia.use(piniaPersist)

app.use(notivue)
app.use(pinia)
app.use(router)
app.mount('#app')
