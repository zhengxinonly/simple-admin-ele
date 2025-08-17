import { createRouter, createWebHistory } from "vue-router";
import Index from "../pages/index.vue";
import Login from "~/pages/login.vue";

import AdminIndex from "../pages/index.vue";

import Admin from "~/layouts/admin.vue";

import Department from "~/pages/system/department.vue";
import Rights from "~/pages/system/rights.vue";
import Role from "~/pages/system/role.vue";
import User from "~/pages/system/user.vue";
import Dict from "~/pages/system/dicts.vue";

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: "/",
            name: "home",
            component: Admin,
            children: [
                { path: "/", component: Index },

                // 系统管理
                { path: "/system/school", component: Department, meta: { title: "部门管理" } },
                { path: "/system/menu", component: Rights, meta: { title: "权限管理" } },
                { path: "/system/role", component: Role, meta: { title: "角色管理" } },
                { path: "/system/user", component: User, meta: { title: "用户管理" } },
                { path: "/system/test", component: Dict, meta: { title: "字典管理" } },
            ],
        },
        { path: "/login", component: Login },
        // {
        //   path: '/about',
        //   name: 'about',
        //   // route level code-splitting
        //   // this generates a separate chunk (About.[hash].js) for this route
        //   // which is lazy-loaded when the route is visited.
        //   component: () => import('../views/AboutView.vue'),
        // },
    ],
});

export default router;
