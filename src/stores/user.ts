import { defineStore } from "pinia";
import { ref } from "vue";

export const useUserStore = defineStore(
    "next-user",
    () => {
        const id = ref<number | null>(null);
        const username = ref("");
        const mobile = ref("");
        const roles = ref<string[]>([]);
        const permissions = ref<string[]>([]);

        function setProfile(payload: {
            id?: number | null;
            username?: string;
            mobile?: string;
            roles?: string[];
            permissions?: string[];
        }) {
            id.value = payload.id ?? null;
            username.value = payload.username ?? "";
            mobile.value = payload.mobile ?? "";
            roles.value = payload.roles ?? [];
            permissions.value = payload.permissions ?? [];
        }

        function clear() {
            id.value = null;
            username.value = "";
            mobile.value = "";
            roles.value = [];
            permissions.value = [];
        }

        return {
            id,
            username,
            mobile,
            roles,
            permissions,
            setProfile,
            clear,
        };
    },
    {
        persist: {
            storage: localStorage,
            pick: ["id", "username", "mobile", "roles", "permissions"],
        },
    }
);
