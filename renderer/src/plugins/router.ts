import { createRouter, createWebHashHistory } from "vue-router";

export const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      name: "root",
      path: "/",
      component: () => import("@/layouts/DefaultLayout.vue"),
      children: [
        {
          name: "components-view",
          path: "components",
          component: () => import("@/views/ComponentsView.vue"),
        },
      ],
    },
  ],
});
