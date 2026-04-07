import { createApp } from 'vue'
import App from './App.vue'
import { createPinia } from 'pinia'
import router from './router'

// AdminLTE / Bootstrap assets
import 'bootstrap/dist/css/bootstrap.min.css'
import '@fortawesome/fontawesome-free/css/all.min.css'
import 'admin-lte/dist/css/adminlte.min.css'

import $ from 'jquery'
window.$ = window.jQuery = $

import 'popper.js'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import 'admin-lte/dist/js/adminlte.min.js'

const app = createApp(App)

app.use(createPinia)
app.use(router)
app.mount('#app')
