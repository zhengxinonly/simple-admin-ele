<template>
    <div class="icon-example-container">
        <div class="example-section">
            <h3 class="section-title">
                <Icon icon="mdi:lightbulb" class="mr-2 text-yellow-500" />
                图标组件示例
            </h3>

            <!-- 基础使用 -->
            <div class="example-item">
                <h4 class="item-title">基础使用</h4>
                <div class="icon-row">
                    <Icon icon="mdi:home" />
                    <Icon icon="mdi:user" />
                    <Icon icon="mdi:settings" />
                </div>
                <code class="code-example"> &lt;Icon icon="mdi:home" /&gt; </code>
            </div>

            <!-- 大小变化 -->
            <div class="example-item">
                <h4 class="item-title">不同大小</h4>
                <div class="icon-row items-end">
                    <Icon icon="mdi:star" class="text-sm" />
                    <Icon icon="mdi:star" class="text-base" />
                    <Icon icon="mdi:star" class="text-lg" />
                    <Icon icon="mdi:star" class="text-xl" />
                    <Icon icon="mdi:star" class="text-2xl" />
                    <Icon icon="mdi:star" class="text-3xl" />
                </div>
                <code class="code-example"> &lt;Icon icon="mdi:star" class="text-2xl" /&gt; </code>
            </div>

            <!-- 颜色变化 -->
            <div class="example-item">
                <h4 class="item-title">不同颜色</h4>
                <div class="icon-row">
                    <Icon icon="mdi:heart" class="text-2xl text-red-500" />
                    <Icon icon="mdi:heart" class="text-2xl text-pink-500" />
                    <Icon icon="mdi:heart" class="text-2xl text-purple-500" />
                    <Icon icon="mdi:heart" class="text-2xl text-blue-500" />
                    <Icon icon="mdi:heart" class="text-2xl text-green-500" />
                </div>
                <code class="code-example">
                    &lt;Icon icon="mdi:heart" class="text-red-500 text-2xl" /&gt;
                </code>
            </div>

            <!-- 在按钮中使用 -->
            <div class="example-item">
                <h4 class="item-title">在按钮中使用</h4>
                <div class="button-row">
                    <el-button type="primary" size="small">
                        <Icon icon="mdi:plus" class="mr-1" />
                        新增
                    </el-button>
                    <el-button type="success" size="small">
                        <Icon icon="mdi:check" class="mr-1" />
                        确认
                    </el-button>
                    <el-button type="warning" size="small">
                        <Icon icon="mdi:pencil" class="mr-1" />
                        编辑
                    </el-button>
                    <el-button type="danger" size="small">
                        <Icon icon="mdi:delete" class="mr-1" />
                        删除
                    </el-button>
                </div>
                <code class="code-example">
                    &lt;el-button type="primary"&gt; &lt;Icon icon="mdi:plus" class="mr-1" /&gt;
                    新增 &lt;/el-button&gt;
                </code>
            </div>

            <!-- 使用工具类 -->
            <div class="example-item">
                <h4 class="item-title">使用工具类</h4>
                <div class="icon-row">
                    <Icon v-bind="homeIconProps" />
                    <Icon v-bind="userIconProps" />
                    <Icon v-bind="settingsIconProps" />
                </div>
                <code class="code-example">
                    // 在 script setup 中 const homeIconProps = createIconProps('home', '2xl',
                    'primary') // 在模板中 &lt;Icon v-bind="homeIconProps" /&gt;
                </code>
            </div>
        </div>
    </div>
</template>

<script setup>
import { createIconProps } from "@/utils/iconify.js";

// 使用工具类创建图标属性
const homeIconProps = createIconProps("home", "2xl", "primary");
const userIconProps = createIconProps("user", "2xl", "success");
const settingsIconProps = createIconProps("settings", "2xl", "warning");
</script>

<style scoped>
.icon-example-container {
    padding: 20px;
    max-width: 800px;
}

.example-section {
    background: #f9fafb;
    border-radius: 8px;
    padding: 20px;
}

.section-title {
    font-size: 18px;
    font-weight: 600;
    margin-bottom: 20px;
    display: flex;
    align-items: center;
    color: #374151;
}

.example-item {
    margin-bottom: 24px;
    padding: 16px;
    background: white;
    border-radius: 6px;
    border: 1px solid #e5e7eb;
}

.item-title {
    font-size: 14px;
    font-weight: 500;
    margin-bottom: 12px;
    color: #6b7280;
}

.icon-row {
    display: flex;
    gap: 16px;
    align-items: center;
    margin-bottom: 12px;
}

.button-row {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    margin-bottom: 12px;
}

.code-example {
    display: block;
    background: #f3f4f6;
    padding: 8px 12px;
    border-radius: 4px;
    font-family: "Courier New", monospace;
    font-size: 12px;
    color: #374151;
    white-space: pre-wrap;
    border-left: 3px solid #3b82f6;
}
</style>
