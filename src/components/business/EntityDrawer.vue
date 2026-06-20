<script setup lang="ts">
defineProps<{
    modelValue: boolean;
    title: string;
    size?: string;
    loading?: boolean;
    confirmText?: string;
}>();

defineEmits<{
    (event: "update:modelValue", value: boolean): void;
    (event: "submit"): void;
}>();
</script>

<template>
    <el-drawer
        :model-value="modelValue"
        :title="title"
        :size="size || '560px'"
        destroy-on-close
        @update:model-value="$emit('update:modelValue', $event)"
    >
        <slot />
        <template #footer>
            <div class="entity-drawer__actions">
                <el-button @click="$emit('update:modelValue', false)">取消</el-button>
                <el-button type="primary" :loading="loading" @click="$emit('submit')">
                    {{ confirmText || "提交" }}
                </el-button>
            </div>
        </template>
    </el-drawer>
</template>

<style scoped lang="scss">
.entity-drawer__actions {
    display: flex;
    justify-content: flex-end;
    gap: 12px;
    width: 100%;
}
</style>
