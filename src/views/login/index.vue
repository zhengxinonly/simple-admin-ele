<script setup lang="ts">
import { ElMessage } from "element-plus";
import { reactive, ref } from "vue";
import { useRouter } from "vue-router";

import { login } from "@/api/modules/auth";
import { useAuthStore } from "@/stores/auth";
import { useUserStore } from "@/stores/user";

const router = useRouter();
const authStore = useAuthStore();
const userStore = useUserStore();

const form = reactive({
    mobile: "",
    password: "",
});

const loading = ref(false);

function normalizeUserPayload(payload: Record<string, unknown>) {
    const permissionCodes = Array.isArray(payload.permission_codes)
        ? (payload.permission_codes as string[])
        : [];

    userStore.setProfile({
        id: typeof payload.id === "number" ? payload.id : null,
        username: typeof payload.username === "string" ? payload.username : "",
        mobile: typeof payload.mobile === "string" ? payload.mobile : "",
        roles: Array.isArray(payload.role_code) ? (payload.role_code as string[]) : [],
        permissions: permissionCodes,
    });
}

async function submit() {
    if (!form.mobile || !form.password) {
        ElMessage.warning("请输入手机号和密码");
        return;
    }

    loading.value = true;

    try {
        const response = (await login(form)) as { data?: Record<string, unknown>; msg?: string };
        const payload = response?.data ?? {};
        const accessToken = typeof payload.access_token === "string" ? payload.access_token : "";
        const refreshToken = typeof payload.refresh_token === "string" ? payload.refresh_token : "";

        if (!accessToken) {
            throw new Error("登录响应中缺少 access_token");
        }
        if (!Array.isArray(payload.permission_codes)) {
            throw new Error("登录响应中缺少 permission_codes");
        }

        authStore.setTokens({
            accessToken,
            refreshToken,
        });
        normalizeUserPayload(payload);

        ElMessage.success(response?.msg || "登录成功");
        await router.push("/");
    } catch (error: unknown) {
        const message =
            typeof error === "object" &&
            error !== null &&
            "response" in error &&
            typeof error.response === "object" &&
            error.response !== null &&
            "data" in error.response &&
            typeof error.response.data === "object" &&
            error.response.data !== null &&
            "msg" in error.response.data &&
            typeof error.response.data.msg === "string"
                ? error.response.data.msg
                : error instanceof Error
                  ? error.message
                  : "登录失败，请稍后重试";

        ElMessage.error(message);
    } finally {
        loading.value = false;
    }
}
</script>

<template>
    <div class="login-page">
        <div class="login-card">
            <h1>Simple Admin Next</h1>
            <el-input v-model="form.mobile" placeholder="手机号" />
            <el-input v-model="form.password" type="password" placeholder="密码" show-password />
            <el-button type="primary" :loading="loading" @click="submit">登录</el-button>
        </div>
    </div>
</template>

<style scoped lang="scss">
.login-page {
    display: grid;
    min-height: 100vh;
    place-items: center;
    background: linear-gradient(135deg, #eff6ff, #dbeafe);
}

.login-card {
    display: grid;
    gap: 12px;
    width: min(420px, 90vw);
    padding: 32px;
    background: #fff;
    border-radius: 16px;
    box-shadow: 0 18px 50px rgba(31, 75, 153, 0.12);
}
</style>
