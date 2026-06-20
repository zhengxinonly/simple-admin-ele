import type { RouteRecordRaw } from "vue-router";

import { systemRoutes } from "@/router/routes/modules/system";

export const baseRoutes: RouteRecordRaw[] = [
    {
        path: "/login",
        name: "Login",
        component: () => import("../../views/login/index.vue"),
        meta: {
            title: "登录",
            requiresAuth: false,
        },
    },
    {
        path: "/",
        name: "Admin",
        component: () => import("../../layouts/admin/index.vue"),
        meta: {
            title: "后台",
            requiresAuth: true,
        },
        children: [
            {
                path: "",
                name: "Dashboard",
                component: () => import("../../views/dashboard/index.vue"),
                meta: {
                    title: "仪表盘",
                    icon: "material-symbols-light:chart-data-outline-rounded",
                    requiresAuth: true,
                    keepAlive: true,
                    menuGroup: "dashboard",
                    menuGroupTitle: "后台面板",
                    menuGroupIcon: "material-symbols-light:home-outline-rounded",
                    menuGroupOrder: 10,
                    order: 10,
                },
            },
            ...systemRoutes,
        ],
    },
    {
        path: "/:pathMatch(.*)*",
        redirect: "/",
    },
];
