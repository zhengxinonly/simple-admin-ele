<script setup lang="ts">
import { ElMessage } from "element-plus";
import { computed, reactive, ref } from "vue";

import router from "@/router";
import { changePassword } from "@/api/modules/auth";
import { useAuthStore } from "@/stores/auth";
import { useMenuStore } from "@/stores/menu";
import { useUserStore } from "@/stores/user";

const authStore = useAuthStore();
const menuStore = useMenuStore();
const userStore = useUserStore();
const passwordDrawerVisible = ref(false);
const submitting = ref(false);
const formRef = ref();

const passwordForm = reactive({
    old_password: "",
    new_password: "",
    re_password: "",
});

const logoText = computed(() => (menuStore.collapsed ? "sae" : "simple admin ele"));
const logoWidth = computed(() => (menuStore.collapsed ? "72px" : "220px"));

const passwordRules = {
    old_password: [{ required: true, message: "请输入旧密码", trigger: "blur" }],
    new_password: [{ required: true, message: "请输入新密码", trigger: "blur" }],
    re_password: [
        { required: true, message: "请再次输入新密码", trigger: "blur" },
        {
            validator: (_rule: unknown, value: string, callback: (error?: Error) => void) => {
                if (value !== passwordForm.new_password) {
                    callback(new Error("两次输入的新密码不一致"));
                    return;
                }
                callback();
            },
            trigger: "blur",
        },
    ],
};

function openChangePassword() {
    passwordForm.old_password = "";
    passwordForm.new_password = "";
    passwordForm.re_password = "";
    passwordDrawerVisible.value = true;
}

async function submitChangePassword() {
    await formRef.value.validate();
    submitting.value = true;

    try {
        await changePassword({
            old_password: passwordForm.old_password,
            new_password: passwordForm.new_password,
        });
        ElMessage.success("修改密码成功");
        passwordDrawerVisible.value = false;
    } finally {
        submitting.value = false;
    }
}

async function logout() {
    authStore.clear();
    userStore.clear();
    menuStore.setActiveTab("/");
    ElMessage.success("已退出登录");
    await router.push("/login");
}

function refreshPage() {
    window.location.reload();
}

function toggleFullScreen() {
    if (document.fullscreenElement) {
        void document.exitFullscreen();
        return;
    }

    void document.documentElement.requestFullscreen?.();
}
</script>

<template>
    <header class="app-header">
        <div class="app-header__left">
            <div
                class="app-header__logo"
                :class="{ 'is-collapsed': menuStore.collapsed }"
                :style="{ width: logoWidth }"
            >
                {{ logoText }}
            </div>
            <button class="app-header__icon-btn" type="button" @click="menuStore.toggleCollapsed()">
                <Icon
                    :icon="
                        menuStore.collapsed ? 'material-symbols:menu' : 'material-symbols:menu-open'
                    "
                />
            </button>
            <button class="app-header__icon-btn" type="button" @click="refreshPage">
                <Icon icon="material-symbols:refresh" />
            </button>
            <button class="app-header__icon-btn" type="button" @click="toggleFullScreen">
                <Icon icon="material-symbols:fullscreen" />
            </button>
        </div>
        <div class="app-header__actions">
            <el-dropdown
                @command="
                    command => {
                        if (command === 'rePassword') openChangePassword();
                        if (command === 'logout') logout();
                    }
                "
            >
                <span class="app-header__user-trigger">
                    <el-avatar class="app-header__avatar">
                        {{ userStore.username?.[0] || "U" }}
                    </el-avatar>
                    <span class="app-header__user">{{ userStore.username || "未命名用户" }}</span>
                    <Icon icon="material-symbols:keyboard-arrow-down" />
                </span>
                <template #dropdown>
                    <el-dropdown-menu>
                        <el-dropdown-item command="rePassword">修改密码</el-dropdown-item>
                        <el-dropdown-item command="logout">退出登录</el-dropdown-item>
                    </el-dropdown-menu>
                </template>
            </el-dropdown>
        </div>
    </header>

    <el-drawer
        v-model="passwordDrawerVisible"
        title="修改密码"
        size="420px"
        destroy-on-close
        append-to-body
    >
        <el-form ref="formRef" :model="passwordForm" :rules="passwordRules" label-width="90px">
            <el-form-item label="旧密码" prop="old_password">
                <el-input v-model="passwordForm.old_password" type="password" show-password />
            </el-form-item>
            <el-form-item label="新密码" prop="new_password">
                <el-input v-model="passwordForm.new_password" type="password" show-password />
            </el-form-item>
            <el-form-item label="确认密码" prop="re_password">
                <el-input v-model="passwordForm.re_password" type="password" show-password />
            </el-form-item>
        </el-form>
        <template #footer>
            <div class="app-header__drawer-footer">
                <el-button @click="passwordDrawerVisible = false">取消</el-button>
                <el-button type="primary" :loading="submitting" @click="submitChangePassword"
                    >保存</el-button
                >
            </div>
        </template>
    </el-drawer>
</template>

<style scoped lang="scss">
.app-header {
    position: fixed;
    top: 0;
    right: 0;
    left: 0;
    z-index: 1000;
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 56px;
    padding: 0 18px 0 0;
    color: #fff;
    background: #409eff;
    box-shadow: 0 1px 0 rgba(0, 0, 0, 0.08);
}

.app-header__left {
    display: flex;
    align-items: center;
    height: 56px;
}

.app-header__logo {
    height: 56px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
    font-weight: 300;
    letter-spacing: 0.5px;
    white-space: nowrap;
    transition: width 0.2s ease;
}

.app-header__logo.is-collapsed {
    width: 72px;
    font-size: 14px;
}

.app-header__icon-btn {
    width: 42px;
    height: 56px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    cursor: pointer;
    border: 0;
    background: transparent;
}

.app-header__icon-btn:hover {
    background: rgba(255, 255, 255, 0.16);
}

.app-header__actions {
    display: flex;
    align-items: center;
    gap: 10px;
    height: 56px;
}

.app-header__user {
    font-size: 14px;
}

.app-header__user-trigger {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    height: 56px;
    padding: 0 14px;
    cursor: pointer;
    color: #fff;
}

.app-header__avatar {
    width: 32px;
    height: 32px;
    background: rgba(255, 255, 255, 0.24);
}

.app-header__drawer-footer {
    display: flex;
    justify-content: flex-end;
    gap: 12px;
}
</style>
