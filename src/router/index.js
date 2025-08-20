import { createRouter, createWebHistory } from 'vue-router'


const routes=[
    {
        path:'/',
        name:"Home",
        component:()=>import('@/views/Home.vue')
    },
     {
        path:'/about',
        name:"About",
        component:()=>import('@/views/About.vue')
    },
    {
        path:'/contact',
        name:"Contact",
        component:()=>import('@/views/Contact.vue')
    },
    {
        path:'/blog',
        name:"Blog",
        component:()=>import('@/views/Blog.vue')
    }
]


const router=createRouter({
    history:createWebHistory(),
    routes:routes
})

export default router