import { createApp } from 'vue';
import axios from 'axios';
import App from './App.vue';
import router from './router';
import './styles.css';

const apiBaseUrl = (import.meta.env.VITE_API_URL || '/').replace(/\/$/, '');
axios.defaults.baseURL = apiBaseUrl;

createApp(App).use(router).mount('#app');