<script setup>
import { LoginApi } from "@/apis/admin/index.js";
import { useRouter } from "vue-router";
import { useRePassword, useLogout } from "~/layouts/components/rePasswordHook.js";
import { useMenuStore } from "@/stores/useMenuStore.js";
import { useUserStore } from "@/stores/useUserStore.js";
import FormDrawer from "~/components/formDrawer.vue";
import { toast } from "@/composables/util.js";

const menuStore = useMenuStore();
const userStore = useUserStore();

const router = useRouter();
const { handleLogout } = useLogout();
// 添加事件处理
const handleCommand = c => {
    switch (c) {
        case "logout":
            // 提示退出登录成功
            toast("退出登录成功");
            // 延迟执行清理和跳转，确保通知能够显示
            setTimeout(() => {
                userStore.clear();
                localStorage.removeItem("tabList");
                // 跳转回登录页
                router.push({ path: "/login" });
            }, 1000);
            break;
        case "rePassword":
            openRePasswordForm();
            break;
    }
};

// 刷新
const handleRefresh = () => location.reload();

const { formDrawerRef, form, rules, formRef, onSubmit, openRePasswordForm } = useRePassword();
</script>

<template>
    <div class="f-header">
        <span
            class="logo"
            :style="{ width: menuStore.asideWidth }"
            v-if="menuStore.asideWidth !== '0px'"
        >
            {{ menuStore.asideWidth === "250px" ? "simple admin ele" : "sae" }}
        </span>
        <Icon
            icon="material-symbols:menu-open"
            v-if="menuStore.asideWidth === '250px'"
            class="icon-btn"
            @click="menuStore.handleAsideWidth"
        />
        <Icon
            icon="material-symbols:menu"
            v-else
            class="icon-btn"
            @click="menuStore.handleAsideWidth"
        />
        <Icon icon="material-symbols:refresh" class="icon-btn" @click="handleRefresh" />
        <div class="ml-auto flex items-center">
            <Icon icon="material-symbols:fullscreen" class="icon-btn" />
            <el-dropdown class="dropdown" @command="handleCommand">
                <span class="flex items-center text-white">
                    <el-avatar class="mr-2">
                        {{ userStore.username && userStore.username[0] }}
                    </el-avatar>
                    <Icon
                        icon="material-symbols:keyboard-arrow-down"
                        class="el-icon--right text-base"
                    />
                </span>
                <template #dropdown>
                    <el-dropdown-menu>
                        <el-dropdown-item command="rePassword">修改密码</el-dropdown-item>
                        <el-dropdown-item command="logout">退出登录</el-dropdown-item>
                    </el-dropdown-menu>
                </template>
            </el-dropdown>
        </div>
    </div>
    <form-drawer
        ref="formDrawerRef"
        title="修改密码"
        destroyOnClose
        @on-submit="onSubmit"
        :size="'45%'"
    >
        <el-form ref="formRef" :rules="rules" :model="form" label-width="80px" size="small">
            <el-form-item prop="old_password" label="旧密码">
                <el-input v-model="form.old_password" placeholder="请输入旧密码"></el-input>
            </el-form-item>
            <el-form-item prop="new_password" label="新密码">
                <el-input
                    type="password"
                    v-model="form.new_password"
                    placeholder="请输入密码"
                    show-password
                ></el-input>
            </el-form-item>
            <el-form-item prop="re_password" label="确认密码">
                <el-input
                    type="password"
                    v-model="form.re_password"
                    placeholder="请输入确认密码"
                    show-password
                ></el-input>
            </el-form-item>
        </el-form>
    </form-drawer>
</template>

<style>
.f-header {
    display: flex;
    align-items: center;
    color: #fff; /* text-white */
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    height: 64px;
    z-index: 1000;
    background-color: #409eff;
}

.logo {
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 18px;
    font-weight: 100; /* font-thin */
}

.icon-btn {
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 18px;
    width: 42px;
    height: 64px;
    padding: 0.5rem; /* px-2 */
    cursor: pointer;
    color: #fff;
}

.icon-btn:hover {
    background-color: #167fec;
}

.f-header .dropdown {
    height: 64px;
    cursor: pointer;
    display: flex;
    justify-content: center;
    align-items: center;
    margin-left: 1.25rem; /* mx-5 */
    margin-right: 1.25rem; /* mx-5 */
}
</style>
