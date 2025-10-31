import { createApp } from 'vue'
import { Quasar, Notify } from 'quasar'
import App from './App.vue'
import routes from './router/routes'
import { createRouter, createWebHashHistory } from 'vue-router'
import './css/app.css'

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

const app = createApp(App)
app.use(Quasar, { plugins: { Notify } })
app.use(router)
app.mount('#q-app')
