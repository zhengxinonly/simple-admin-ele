<script setup>
import { useRouter, onBeforeRouteUpdate } from "vue-router";
import { computed, onBeforeMount, onMounted, reactive, ref, watch } from "vue";
import { useUserStore } from "@/stores/useUserStore.js";
import { useMenuStore } from "@/stores/useMenuStore.js";

const menu_store = useMenuStore();
const userStore = useUserStore();

const changePath = code => {
    router.push(code);
};

// 是否折叠
const isCollapse = computed(() => !(menu_store.asideWidth === "250px"));

const router = useRouter();

import { useRoute } from "vue-router";
import { useDevice } from "~/composables/useDevice.js";

const route = useRoute();

menu_store.setDefaultActive(route.path);

const asideMenus = reactive([
    {
        name: "后台面板",
        icon: "material-symbols-light:home-outline-rounded",
        child: [
            {
                name: "主控台",
                icon: "material-symbols-light:chart-data-outline-rounded",
                path: "/",
            },
        ],
    },
]);

const adminMenu = [
    {
        name: "系统管理",
        icon: "material-symbols-light:settings-outline-rounded",
        child: [
            {
                name: "用户管理",
                icon: "material-symbols-light:deployed-code-account-outline-sharp",
                path: "/system/user",
            },
            {
                name: "角色管理",
                icon: "material-symbols-light:person-2-outline-rounded",
                path: "/system/role",
            },
            {
                name: "权限管理",
                icon: "material-symbols-light:person-search-outline-rounded",
                path: "/system/menu",
            },
            {
                name: "部门管理",
                icon: "material-symbols-light:school-outline-rounded",
                path: "/system/school",
            },
            {
                name: "字典管理",
                icon: "material-symbols-light:book-outline-rounded",
                path: "/system/test",
            },
        ],
    },
];

const initMenu = () => {
    asideMenus.push(...adminMenu);
};

onBeforeMount(() => {
    initMenu();
});

const handleSelect = e => {
    if (isMobile.value) {
        menu_store.asideWidth = "0px";
    }
    router.push(e);
};

onBeforeRouteUpdate((to, from, next) => {
    menu_store.setDefaultActive(to.path);
    next();
});

const { isMobile } = useDevice();

watch(isMobile, (newVal, oldVal) => {
    console.log(navigator.userAgent);
    if (isMobile.value) {
        menu_store.asideWidth = "0px";
    } else {
    }
});
</script>

<template>
    <div class="f-menu" :style="{ width: menu_store.asideWidth }">
        <el-menu
            :collapse="isCollapse"
            class="el-menu-vertical-demo"
            @select="handleSelect"
            :collapse-transition="false"
            :default-active="menu_store.activeTab"
        >
            <template v-for="(item, index) in asideMenus" :key="index">
                <!--如果是二级菜单-->
                <el-sub-menu v-if="item.child && item.child.length > 0" :index="item.name">
                    <template #title>
                        <Icon :icon="item.icon" class="mr-2 text-base" />
                        <span>{{ item.name }}</span>
                    </template>
                    <!--渲染二级菜单的子菜单-->
                    <el-menu-item
                        v-for="(item2, index2) in item.child"
                        :key="index2"
                        :index="item2.path"
                    >
                        <Icon v-if="item2.icon" :icon="item2.icon" class="mr-2 text-sm" />
                        <template #title>{{ item2.name }}</template>
                    </el-menu-item>
                </el-sub-menu>

                <!--否则则是一级菜单-->
                <el-menu-item v-else :index="item.path">
                    <Icon :icon="item.icon" class="mr-2 text-base" />
                    <span>{{ item.name }}</span>
                </el-menu-item>
            </template>
        </el-menu>
        <!--    婴幼儿操作控制切换按钮-->
        <div
            class="side-bottom"
            :style="{
                flexDirection: menu_store.asideWidth === '250px' ? 'row' : 'column',
            }"
            v-if="userStore.schoolId === '1583816080853757953'"
        >
            <el-button type="primary" link @click="changePath('/')"> 控制<br />管理</el-button>
            <el-button type="primary" link @click="changePath('/production')">
                生产<br />管理</el-button
            >
        </div>
    </div>
</template>

<style scoped>
.f-menu {
    width: 250px;
    top: 64px;
    bottom: 0;
    left: 0;
    overflow: auto;
    background: var(--color-white);
    box-shadow:
        0 4px 6px -1px rgb(0 0 0 / 0.1),
        0 2px 4px -2px rgb(0 0 0 / 0.1); /* shadow-md */
    position: fixed;
}

.el-menu-vertical-demo {
    border: 0; /* border-0 */
}

.side-bottom {
    position: absolute;
    display: flex;
    flex-direction: row;
    width: 100%;
    justify-content: space-around;
    bottom: 0;
}

.side-bottom div {
    margin: 0 auto 5px;
}
</style>
