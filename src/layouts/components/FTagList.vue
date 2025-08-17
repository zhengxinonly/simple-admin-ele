<script setup>
import { useMenuStore } from "@/stores/useMenuStore.js";

const menuStore = useMenuStore();

import { useTabList } from "./tabListHook";

const { activeTab, tabList, changeTab, removeTab, handleClose } = useTabList();
</script>

<template>
    <!--设置距离左侧的距离-->
    <div class="f-tag-list" :style="{ left: menuStore.asideWidth }">
        <el-tabs
            v-model="activeTab"
            type="card"
            class="demo-tabs"
            style="min-width: 100px"
            @tab-change="changeTab"
            @tab-remove="removeTab"
        >
            <el-tab-pane
                v-for="item in tabList"
                :key="item.path"
                :label="item.title"
                :name="item.path"
                :closable="item.path !== '/'"
            >
            </el-tab-pane>
        </el-tabs>
        <!--下拉选型框-->
        <span class="tag-btn">
            <el-dropdown @command="menuStore.handleClose">
                <span class="el-dropdown-link">
                    <Icon icon="material-symbols-light:keyboard-arrow-down" class="text-base" />
                </span>
                <template #dropdown>
                    <el-dropdown-menu>
                        <el-dropdown-item command="clearOther">关闭其他</el-dropdown-item>
                        <el-dropdown-item command="clearAll">关闭所有</el-dropdown-item>
                    </el-dropdown-menu>
                </template>
            </el-dropdown>
        </span>
    </div>
    <div style="height: 44px"></div>
</template>

<style scoped>
/*标签导航栏的布局*/
.f-tag-list {
    position: fixed;
    background-color: var(--color-gray-100); /* gray-100 */
    display: flex;
    align-items: center;
    padding-left: 0.5rem;
    padding-right: 0.5rem;
    top: 64px;
    right: 0;
    height: 44px;
    z-index: 100;
}

:deep(.el-tabs) {
    padding-top: 10px;
}

/*下拉选型框样式*/
.tag-btn {
    background-color: #fff; /* bg-white */
    border-radius: 0.25rem; /* rounded */
    margin-left: auto; /* ml-auto */
    display: flex; /* flex */
    align-items: center; /* items-center */
    justify-content: center; /* justify-center */
    padding-left: 0.5rem; /* px-2 */
    padding-right: 0.5rem; /* px-2 */
    height: 32px;
}
/*去掉默认样式*/
:deep(.el-tabs__header) {
    border: 0 !important;
    margin-top: 0;
}

:deep(.el-tabs__nav) {
    border: 0 !important;
    line-height: 32px;
    margin-top: 10px;
}

:deep(.el-tabs__item) {
    border: 0 !important;
    height: 32px;
    line-height: 32px;
    background-color: #fff; /* bg-white */
    margin-left: 0.25rem; /* mx-1 */
    margin-right: 0.25rem; /* mx-1 */
    border-radius: 0.25rem; /* rounded */
}

/*左右切换的图标*/
:deep(.el-tabs__nav-next),
:deep(.el-tabs__nav-prev) {
    line-height: 32px;
    height: 32px;
}

/*最后最前禁止滚动*/
:deep(.is-disabled) {
    cursor: not-allowed;
    color: var(--color-gray-300);
}

:deep(.el-tabs__nav-prev) {
    background-color: #fbfbfb;
}

:deep(.el-tabs__nav-next) {
    background-color: #fbfbfb;
    margin-right: 5px;
}
</style>
