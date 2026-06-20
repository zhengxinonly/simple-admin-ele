<script setup lang="ts">
defineProps<{
    title: string;
    description?: string;
}>();
</script>

<template>
    <section class="page-header">
        <div class="page-header__copy">
            <h1>{{ title }}</h1>
            <p v-if="description">{{ description }}</p>
        </div>
        <div v-if="$slots.actions" class="page-header__actions">
            <slot name="actions" />
        </div>
    </section>
</template>

<style scoped lang="scss">
.page-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 16px 20px;
    background: #fff;
    border-radius: 6px;
}

.page-header__copy {
    h1 {
        margin: 0 0 6px;
        font-size: 20px;
    }

    p {
        margin: 0;
        color: #6b7280;
    }
}

.page-header__actions {
    display: flex;
    align-items: center;
    gap: 12px;
}
</style>
