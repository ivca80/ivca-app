import { createRouter, createWebHistory } from 'vue-router';
import Home from '../Home.vue';
import About from '../About.vue';
import Contact from '../Contact.vue';
import Novosti from '../Novosti.vue';
import Raspored from '../Raspored.vue';


const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/about', name: 'About', component: About },
  { path: '/contact', name: 'Contact', component: Contact },
  { path: '/novosti' , name: 'Novosti', component: Novosti },
  { path: '/raspored' , name: 'Raspored', component: Raspored }
 ];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;