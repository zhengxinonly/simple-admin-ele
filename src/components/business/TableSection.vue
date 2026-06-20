<script setup lang="ts">
defineProps<{
    loading?: boolean;
    currentPage: number;
    pageSize: number;
    total: number;
    pageSizes?: number[];
}>();

defineEmits<{
    (event: "page-change", page: number): void;
    (event: "size-change", size: number): void;
}>();
</script>

<template>
    <section class="table-section">
        <div v-if="$slots.search" class="table-section__search">
            <slot name="search" />
        </div>
        <div class="table-section__table">
            <slot />
        </div>
        <div class="table-section__pagination">
            <el-pagination
                :current-page="currentPage"
                :page-size="pageSize"
                :page-sizes="pageSizes || [10, 20, 50, 100]"
                layout="total, sizes, prev, pager, next, jumper"
                :total="total"
                @current-change="$emit('page-change', $event)"
                @size-change="$emit('size-change', $event)"
            />
        </div>
    </section>
</template>

<style scoped lang="scss">
.table-section {
    display: grid;
    gap: 16px;
    padding: 16px 20px;
    background: #fff;
    border-radius: 6px;
}

.table-section__pagination {
    display: flex;
    justify-content: flex-end;
}
</style>
