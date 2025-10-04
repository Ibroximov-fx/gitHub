import { createMemoryHistory, createRouter } from 'vue-router'
import Home  from '../pages/home.vue'
import Composid from "../layouts/composid.vue";

const routes = [
    {
        path: '/',
        name: 'composid',
        component:Composid,
        children: [
            {
                path: '',
                name: 'Home',
                component: Home
            }
        ]
    }
]

export const router = createRouter({
    history: createMemoryHistory(),
    routes,
})