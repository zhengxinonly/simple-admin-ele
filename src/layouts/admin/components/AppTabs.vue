<script setup lang="ts">
import { computed } from "vue";

import router from "@/router";
import { useMenuStore } from "@/stores/menu";

const menuStore = useMenuStore();

const tabsLeft = computed(() => (menuStore.collapsed ? "72px" : "220px"));

function changeTab(path: string) {
    menuStore.setActiveTab(path);
    router.push(path);
}

function closeTab(path: string) {
    menuStore.removeTab(path);
    if (menuStore.activeTab !== path) {
        router.push(menuStore.activeTab);
    }
}

function handleCommand(command: string) {
    if (command === "clearOther") {
        menuStore.clearOtherTabs();
    } else if (command === "clearAll") {
        menuStore.clearAllTabs();
    }
    router.push(menuStore.activeTab);
}
</script>

<template>
    <div class="app-tabs" :style="{ left: tabsLeft }">
        <div class="app-tabs__main">
            <el-tabs
                :model-value="menuStore.activeTab"
                type="card"
                @tab-change="changeTab"
                @tab-remove="closeTab"
            >
                <el-tab-pane
                    v-for="item in menuStore.tabs"
                    :key="item.path"
                    :name="item.path"
                    :label="item.title"
                    :closable="item.path !== '/'"
                >
                </el-tab-pane>
            </el-tabs>
        </div>
        <el-dropdown @command="handleCommand">
            <button class="app-tabs__dropdown" type="button">操作</button>
            <template #dropdown>
                <el-dropdown-menu>
                    <el-dropdown-item command="clearOther">关闭其他</el-dropdown-item>
                    <el-dropdown-item command="clearAll">关闭所有</el-dropdown-item>
                </el-dropdown-menu>
            </template>
        </el-dropdown>
    </div>
</template>

<style scoped lang="scss">
.app-tabs {
    position: fixed;
    top: 56px;
    right: 0;
    left: 220px;
    z-index: 900;
    display: flex;
    align-items: center;
    gap: 12px;
    height: 44px;
    padding: 5px 10px;
    background: #f7f7f7;
    transition: left 0.2s ease;
}

.app-tabs__main {
    min-width: 0;
    flex: 1;
}

.app-tabs__dropdown {
    height: 32px;
    padding: 0 12px;
    color: #374151;
    cursor: pointer;
    border: 0;
    border-radius: 4px;
    background: #fff;
}


:deep(.el-tabs__header) {
    margin: 0;
}

:deep(.el-tabs__nav) {
    border: 0 !important;
    display: flex;
    align-items: center;
}

:deep(.el-tabs__item) {
    height: 32px;
    line-height: 32px;
    margin-right: 6px;
    border: 0 !important;
    border-radius: 4px;
    background: #fff;
    padding: 0 10px !important;
}

:deep(.el-tabs__nav-wrap) {
    margin-bottom: 0;
}

:deep(.el-tabs__content) {
    display: none;
}
</style>
