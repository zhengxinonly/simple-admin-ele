<script setup></script>

<template>
    <router-view v-slot="{ Component }">
        <keep-alive :max="10">
            <component :is="Component"></component>
        </keep-alive>
    </router-view>
</template>

<style scoped></style>
