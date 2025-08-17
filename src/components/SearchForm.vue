<script setup>
import { ref } from "vue";

const emit = defineEmits(["onSearch", "onReset"]); // 暴露 submit 事件到父组件
const onSearch = () => {
    showLoading();
    emit("onSearch");
    hideLoading();
}; // 向父组件传递事件
const onReset = () => emit("onReset"); // 向父组件传递事件

const loading = ref(false);
const showLoading = () => (loading.value = true);
const hideLoading = () => (loading.value = false);

defineExpose({
    onSearch,
    onReset,
    showLoading,
    hideLoading,
});
</script>

<template>
    <div class="mt-2 border-b border-gray-300 pb-3">
        <slot></slot>

        <el-row>
            <el-button type="primary" @click="onSearch" :loading="loading">查询</el-button>
            <el-button type="primary" @click="onReset">重置</el-button>
        </el-row>
    </div>
</template>

<style scoped></style>
