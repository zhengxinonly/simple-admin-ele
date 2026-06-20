import type { Router } from "vue-router";

import { useAuthStore } from "@/stores/auth";
import { useMenuStore } from "@/stores/menu";
import { pinia } from "@/stores";

export function setupRouterGuards(router: Router) {
    router.beforeEach(to => {
        const authStore = useAuthStore(pinia);
        const menuStore = useMenuStore(pinia);

        if (to.meta.title) {
            document.title = `${String(to.meta.title)} - Simple Admin`;
        } else {
            document.title = "Simple Admin";
        }

        const requiresAuth = to.meta.requiresAuth !== false;

        if (requiresAuth && !authStore.isLogin) {
            return {
                path: "/login",
                query: {
                    next: to.fullPath,
                },
            };
        }

        if (to.path === "/login" && authStore.isLogin) {
            return { path: "/" };
        }

        if (requiresAuth) {
            menuStore.setActiveTab(to.fullPath);
            menuStore.ensureTab({
                title: String(to.meta.title || "页面"),
                path: to.fullPath,
            });
        }
    });
}
