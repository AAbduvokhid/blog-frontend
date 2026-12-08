import {createRouter, createWebHistory} from 'vue-router'
import PostList from "../views/PostList.vue"
import PostShow from "../views/PostShow.vue";

export default createRouter({
    history: createWebHistory(),
    routes: [
        {path: '/', name: 'posts', component: PostList},
        {path: '/posts/:id', name: 'post', component: PostShow},
    ]
})