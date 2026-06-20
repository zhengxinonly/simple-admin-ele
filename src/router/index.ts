import { createRouter, createWebHistory } from "vue-router";

import { setupRouterGuards } from "@/router/guards";
import { baseRoutes } from "@/router/routes/base";

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: baseRoutes,
});

setupRouterGuards(router);

export default router;
