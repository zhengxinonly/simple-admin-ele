<script setup lang="ts">
import { computed } from "vue";
import { useRouter } from "vue-router";

import { baseRoutes } from "@/router/routes/base";
import { buildMenuGroups } from "@/router/menu";
import { useMenuStore } from "@/stores/menu";
import { useUserStore } from "@/stores/user";

const router = useRouter();
const menuStore = useMenuStore();
const userStore = useUserStore();

const menuGroups = computed(() => {
    const adminRoute = baseRoutes.find(route => route.name === "Admin");
    return buildMenuGroups(adminRoute?.children || [], userStore.permissions);
});

const siderWidth = computed(() => (menuStore.collapsed ? "72px" : "220px"));
const defaultOpeneds = computed(() =>
    menuStore.collapsed ? [] : menuGroups.value.map(group => group.key)
);
const menuRenderKey = computed(
    () => `${menuStore.collapsed}-${defaultOpeneds.value.join(",")}-${menuGroups.value.length}`
);

function handleSelect(path: string) {
    menuStore.setActiveTab(path);
    router.push(path);
}
</script>

<template>
    <aside class="app-sider" :style="{ width: siderWidth }">
        <el-menu
            :key="menuRenderKey"
            :default-active="menuStore.activeTab"
            :default-openeds="defaultOpeneds"
            :collapse="menuStore.collapsed"
            :collapse-transition="false"
            @select="handleSelect"
        >
            <el-sub-menu v-for="group in menuGroups" :key="group.key" :index="group.key">
                <template #title>
                    <Icon v-if="group.icon" :icon="group.icon" class="app-sider__icon" />
                    <span>{{ group.title }}</span>
                </template>
                <el-menu-item v-for="item in group.children" :key="item.path" :index="item.path">
                    <Icon v-if="item.icon" :icon="item.icon" class="app-sider__item-icon" />
                    {{ item.title }}
                </el-menu-item>
            </el-sub-menu>
        </el-menu>
    </aside>
</template>

<style scoped lang="scss">
.app-sider {
    height: calc(100vh - 56px);
    overflow-x: hidden;
    overflow-y: auto;
    background: #fff;
    border-right: 1px solid #e5e7eb;
    transition: width 0.2s ease;
}

:deep(.el-menu) {
    min-height: 100%;
    border-right: 0;
}

.app-sider__icon,
.app-sider__item-icon {
    margin-right: 8px;
    font-size: 16px;
}
</style>
