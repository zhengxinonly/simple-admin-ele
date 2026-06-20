import { defineStore } from "pinia";
import { ref } from "vue";

export interface TabItem {
    title: string;
    path: string;
}

export const useMenuStore = defineStore("next-menu", () => {
    const collapsed = ref(false);
    const activeTab = ref("/");
    const tabs = ref<TabItem[]>([{ title: "仪表盘", path: "/" }]);

    function toggleCollapsed() {
        collapsed.value = !collapsed.value;
    }

    function setActiveTab(path: string) {
        activeTab.value = path;
    }

    function ensureTab(tab: TabItem) {
        if (!tabs.value.some(item => item.path === tab.path)) {
            tabs.value.push(tab);
        }
    }

    function removeTab(path: string) {
        tabs.value = tabs.value.filter(item => item.path !== path || item.path === "/");
        if (activeTab.value === path) {
            activeTab.value = tabs.value[tabs.value.length - 1]?.path ?? "/";
        }
    }

    function clearOtherTabs() {
        tabs.value = tabs.value.filter(item => item.path === "/" || item.path === activeTab.value);
    }

    function clearAllTabs() {
        tabs.value = [{ title: "仪表盘", path: "/" }];
        activeTab.value = "/";
    }

    return {
        collapsed,
        activeTab,
        tabs,
        toggleCollapsed,
        setActiveTab,
        ensureTab,
        removeTab,
        clearOtherTabs,
        clearAllTabs,
    };
});
