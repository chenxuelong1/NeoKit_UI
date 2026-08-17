import { createApp } from 'vue'
import App from './App.vue'

// Design tokens & themes
import '@neokit/ui/styles/tokens/colors.css'
import '@neokit/ui/styles/tokens/base.css'
import '@neokit/ui/styles/themes/light.css'
import '@neokit/ui/styles/themes/dark.css'

const app = createApp(App)
app.mount('#app')
