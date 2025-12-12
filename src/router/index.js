import { createRouter, createMemoryHistory, createWebHistory } from "vue-router";

const routes = [
    {
        path:"/",
        name:"home",
        component: () => import("../pages/Home.vue")
    },
    {
        path:"/producto/:id",
        name:"producto-detalle",
        component: () => import("../pages/ProductoDetalle.vue")
    },
    {
        path:"/pedido",
        name:"pedido",
        component: () => import("../pages/Carrito.vue")
    },
    {
        path:"/pago",
        name:"pago",
        component: () => import("../pages/Pago.vue")
    }
];

const router = createRouter({
    history:createWebHistory(),
    routes,
    scrollBehavior(){
        return {top:0};
    }
});

export default router;