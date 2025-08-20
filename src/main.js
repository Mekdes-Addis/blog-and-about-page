import { createApp } from 'vue'
import App from './App.vue'
import router from '@/router' // now this points to the correct router config
import './index.css'


createApp(App).use(router).mount('#app')
