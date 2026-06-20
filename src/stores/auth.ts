import { defineStore } from "pinia";
import { computed, ref } from "vue";

export const useAuthStore = defineStore(
    "auth",
    () => {
        const accessToken = ref("");
        const refreshToken = ref("");

        const isLogin = computed(() => accessToken.value.length > 0);

        function setTokens(payload: { accessToken: string; refreshToken?: string }) {
            accessToken.value = payload.accessToken;
            refreshToken.value = payload.refreshToken ?? "";
        }

        function clear() {
            accessToken.value = "";
            refreshToken.value = "";
        }

        return {
            accessToken,
            refreshToken,
            isLogin,
            setTokens,
            clear,
        };
    },
    {
        persist: {
            storage: localStorage,
            pick: ["accessToken", "refreshToken"],
        },
    }
);
