<script setup>
import { useRoute, useRouter } from "vue-router";
import { useUserStore } from "@/stores/useUserStore.js";
import IconExample from "@/components/IconExample.vue";

const route = useRoute();
const router = useRouter();
const userStore = useUserStore();
if (userStore.hasRights("ums:rights") === false) {
    router.push({
        path: "/login",
        query: {
            next: route.path,
        },
    });
}
</script>

<template>
    <!-- 管理中心负责管理系统的一切 -->
    <div class="mb-4 flex items-center gap-2">
        <Icon icon="mdi:home" class="text-2xl text-blue-500" />
        <h1 class="text-xl font-bold">后台首页</h1>
    </div>

    <div class="mt-3"></div>
    <div class="mb-3 border-0 bg-gray-50 p-2">
        <el-button text size="small">当前用户为</el-button>
        <el-button text bg size="small" type="primary">{{ userStore.username }}</el-button>
        <el-button text bg size="small" type="primary">{{ userStore.role_name }}</el-button>
    </div>

    <!-- Iconify 图标使用示例 -->
    <div class="iconify-demo mt-6">
        <h2 class="mb-4 flex items-center gap-2 text-lg font-semibold">
            <Icon icon="mdi:palette" class="text-purple-500" />
            Iconify 图标使用示例
        </h2>

        <div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            <!-- 基础图标 -->
            <div class="demo-card rounded-lg border p-4">
                <h3 class="mb-3 flex items-center gap-2 font-medium">
                    <Icon icon="mdi:star" class="text-yellow-500" />
                    基础图标
                </h3>
                <div class="flex items-center gap-3">
                    <Icon icon="mdi:account" class="text-2xl text-blue-500" />
                    <Icon icon="mdi:settings" class="text-2xl text-gray-600" />
                    <Icon icon="mdi:heart" class="text-2xl text-red-500" />
                    <Icon icon="mdi:bell" class="text-2xl text-green-500" />
                </div>
            </div>

            <!-- 操作图标 -->
            <div class="demo-card rounded-lg border p-4">
                <h3 class="mb-3 flex items-center gap-2 font-medium">
                    <Icon icon="mdi:cursor-pointer" class="text-blue-500" />
                    操作图标
                </h3>
                <div class="flex items-center gap-3">
                    <Icon icon="mdi:plus" class="text-2xl text-green-600" />
                    <Icon icon="mdi:pencil" class="text-2xl text-orange-500" />
                    <Icon icon="mdi:delete" class="text-2xl text-red-600" />
                    <Icon icon="mdi:eye" class="text-2xl text-blue-600" />
                </div>
            </div>

            <!-- 系统图标 -->
            <div class="demo-card rounded-lg border p-4">
                <h3 class="mb-3 flex items-center gap-2 font-medium">
                    <Icon icon="mdi:cog" class="text-gray-600" />
                    系统图标
                </h3>
                <div class="flex items-center gap-3">
                    <Icon icon="mdi:database" class="text-2xl text-indigo-500" />
                    <Icon icon="mdi:shield-check" class="text-2xl text-green-600" />
                    <Icon icon="mdi:chart-line" class="text-2xl text-purple-500" />
                    <Icon icon="mdi:folder" class="text-2xl text-yellow-600" />
                </div>
            </div>
        </div>

        <!-- 使用说明 -->
        <div class="mt-6 rounded-lg bg-blue-50 p-4">
            <h3 class="mb-2 flex items-center gap-2 font-medium">
                <Icon icon="mdi:information" class="text-blue-500" />
                使用说明
            </h3>
            <div class="space-y-1 text-sm text-gray-700">
                <p>• 使用 &lt;Icon icon="图标名称" /&gt; 来显示图标</p>
                <p>• 可以通过 class 属性添加样式，如颜色和大小</p>
                <p>• 图标名称格式：图标集：图标名，如 "mdi:home"</p>
                <p>
                    • 更多图标请访问：<a
                        href="https://iconify.design/"
                        target="_blank"
                        class="text-blue-600 hover:underline"
                        >https://iconify.design/</a
                    >
                </p>
            </div>
        </div>
    </div>

    <!-- 详细使用示例 -->
    <div class="mt-8">
        <IconExample />
    </div>
</template>

<style scoped>
.project-info {
    background-color: #f9fafb;
}

.project-info > div:first-child {
    border-left: 4px solid #3397ff;
    border-radius: 4px;
    border-bottom: 1px solid #edeff0;
}

.content {
    color: #666666;
    font-size: 14px;
}
</style>
