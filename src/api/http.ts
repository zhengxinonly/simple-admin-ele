import axios from "axios";

import router from "@/router";
import { useAuthStore } from "@/stores/auth";
import { pinia } from "@/stores";

export const http = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || "/backend-api/v1",
    timeout: 15000,
});

http.interceptors.request.use(config => {
    const authStore = useAuthStore(pinia);

    if (authStore.accessToken) {
        config.headers.Authorization = authStore.accessToken;
    }

    return config;
});

http.interceptors.response.use(
    response => response.data,
    async error => {
        const authStore = useAuthStore(pinia);
        const status = error?.response?.status;

        if (status === 401 || status === 403) {
            authStore.clear();
            await router.push({
                path: "/login",
                query: {
                    next: router.currentRoute.value.fullPath,
                },
            });
        }

        return Promise.reject(error);
    }
);
