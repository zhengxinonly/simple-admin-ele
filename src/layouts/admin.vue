<script setup>
import FHeader from "./components/FHeader.vue";
import FMenu from "./components/FMenu.vue";
import FTagList from "./components/FTagList.vue";

import { useMenuStore } from "@/stores/useMenuStore.js";

const menuStore = useMenuStore();
</script>
<template>
    <div>
        <el-container>
            <el-header>
                <f-header></f-header>
            </el-header>
            <el-container>
                <el-aside :width="menuStore.asideWidth">
                    <f-menu></f-menu>
                </el-aside>
                <el-main>
                    <f-tag-list />
                    <div class="main">
                        <router-view></router-view>
                    </div>
                </el-main>
            </el-container>
        </el-container>
    </div>
</template>

<style scoped>
body {
    background: var(--color-gray-100);
}

:deep(.el-aside) {
    transition: all 0.2s;
}

:deep(.el-container) {
    background: var(--color-gray-100);
}

:deep(.el-main) {
    background-color: #ffffff;
    padding: 10px;
    margin: 10px;
}
</style>
