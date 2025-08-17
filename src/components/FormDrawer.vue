<template>
    <!--接收属性修改组件-->
    <el-drawer
        v-model="showDrawer"
        :title="title"
        :size="size"
        :hide-on-click-modal="false"
        :destroy-on-close="destroyOnClose"
        :before-close="beforeClose"
    >
        <div class="formDrawer">
            <div class="body">
                <!--弹窗组件内容插槽-->
                <slot></slot>
            </div>
            <div class="actions">
                <!--弹窗组件提交事件-->
                <!--新增提交事件 新增按钮 loading -->
                <el-button v-if="showSubmit" type="primary" @click="onSubmit" :loading="loading"
                    >{{ confirmText }}
                </el-button>
                <el-button @click="hide">取消</el-button>
            </div>
        </div>
    </el-drawer>
</template>

<script setup>
import { ref } from "vue";

const showDrawer = ref(false);

// 打开
const show = () => (showDrawer.value = true);
// 关闭
const hide = () => (showDrawer.value = false);

// 接收外部的属性
const props = defineProps({
    title: String,
    size: {
        // 窗口大小
        type: String,
        default: "45%",
    },
    destroyOnClose: {
        // 关闭窗口是否销毁内容
        type: Boolean,
        default: false,
    },
    confirmText: {
        // 确认按钮文字
        type: String,
        default: "提交",
    },
    showSubmit: {
        // 确认按钮文字
        type: Boolean,
        default: true,
    },
});

const loading = ref(false);
const showLoading = () => (loading.value = true);
const hideLoading = () => (loading.value = false);

// 提交
const emit = defineEmits(["on-submit"]); // 暴露 submit 事件到父组件
const onSubmit = () => emit("on-submit"); // 向父组件传递事件

const beforeClose = done => {
    emit("on-before-close");
    done();
};

// 向父组件暴露以下方法，外部通过 ref 进行调用
defineExpose({
    show,
    hide,
    showLoading,
    hideLoading,
});
</script>

<!--弹出组件样式-->
<style scoped>
.formDrawer {
    width: 100%;
    height: 100%;
    position: relative;
    display: flex;
    flex-direction: column;
}

.formDrawer .body {
    flex: 1;
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 50px;
    overflow-x: hidden;
}

.formDrawer .actions {
    height: 50px;
    margin-top: auto;
    display: flex;
    align-items: center;
    /*z-index: -1;*/
}

.el-notification {
    position: relative;
    z-index: 9000;
}

:deep(.el-drawer__body) {
    padding: 0 !important;
}
</style>
