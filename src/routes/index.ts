import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      name: "root",
      component: () => import("@/views/Home.vue"),
    },
    {
      path: "/404",
      name: "404",
      component: () => import("@/views/NotFound.vue"),
    },
  ],
});

export default router;
