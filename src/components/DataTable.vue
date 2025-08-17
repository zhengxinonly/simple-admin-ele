<script setup>
defineProps(["page"]);
</script>

<template>
    <div>
        <slot name="header"></slot>
        <slot></slot>
        <slot name="footer">
            <el-pagination
                class="mt-3"
                v-model:current-page="page.page"
                v-model:page-size="page.size"
                :page-sizes="[10, 20, 50, 100, 1000]"
                layout="prev, pager, next, jumper, total, sizes"
                :total="page.total"
            />
        </slot>
    </div>
</template>

<style scoped></style>
