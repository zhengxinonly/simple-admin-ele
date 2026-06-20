<script setup lang="ts">
import AppHeader from "@/layouts/admin/components/AppHeader.vue";
import AppSider from "@/layouts/admin/components/AppSider.vue";
import AppTabs from "@/layouts/admin/components/AppTabs.vue";
</script>

<template>
    <div class="app-shell">
        <AppHeader />
        <div class="app-shell__body">
            <AppSider />
            <main class="app-shell__main">
                <AppTabs />
                <section class="app-shell__content">
                    <RouterView />
                </section>
            </main>
        </div>
    </div>
</template>

<style scoped lang="scss">
.app-shell {
    min-height: 100vh;
    background: #f5f7fa;
    padding-top: 56px;
}

.app-shell__body {
    display: flex;
    min-height: calc(100vh - 56px);
}

.app-shell__main {
    flex: 1;
    min-width: 0;
    padding-top: 44px;
}

.app-shell__content {
    padding: 16px;
}
</style>
