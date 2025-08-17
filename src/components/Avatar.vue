<script setup>
import { useUserStore } from "@/stores/useUserStore.js";

const useUserStore = userStore();
import { useRouter } from "vue-router";

const router = useRouter();
const handleCommand = command => {
    switch (command) {
        case "logout":
            userStore.clear();
            router.push({ path: "/" });
            break;
        case "backFirst":
            router.push({ path: "/" });
    }
};

function handleLogin() {
    router.push({
        path: "/login",
    });
}
</script>

<template>
    <el-button v-if="!useUserStore.isLogin()" secondary strong class="ml-auto" @click="handleLogin"
        >登录
    </el-button>
    <el-dropdown v-else class="dropdown ml-auto" @command="handleCommand">
        <span class="flex items-center text-white">
            <el-avatar class="mr-2">
                {{ useUserStore.username[0] }}
            </el-avatar>
            <Icon name="material-symbols:keyboard-arrow-down" class="text-xl"></Icon>
        </span>
        <template #dropdown>
            <el-dropdown-menu>
                <el-dropdown-item command="logout">退出登录</el-dropdown-item>
            </el-dropdown-menu>
        </template>
    </el-dropdown>
</template>

<style scoped></style>
