import { ref } from "vue";
import { useRoute } from "vue-router";
import { onBeforeRouteUpdate } from "vue-router";
import { useRouter } from "vue-router";
import { useUserStore } from "@/stores/useUserStore.js";
import { useMenuStore } from "@/stores/useMenuStore.js";

export function useTabList() {
    const route = useRoute();
    const activeTab = ref(route.path);
    const userStore = useUserStore();
    const menuStore = useMenuStore();

    const tabList = ref([
        {
            title: "后台首页",
            path: "/",
        },
    ]);

    const router = useRouter();

    // 添加标签导航
    function addTab(tab) {
        // 获取 tablist 是否存在标签导航
        let noTab = tabList.value.findIndex(t => t.path === tab.path) === -1;
        if (noTab) {
            tabList.value.push(tab);
        }

        localStorage.setItem("tabList", JSON.stringify(tabList.value));
    }

    onBeforeRouteUpdate((to, from) => {
        // 切换激活标签导航栏
        activeTab.value = to.path;
        // 新增标签导航栏
        addTab({
            title: to.meta.title,
            path: to.path,
        });
    });

    const changeTab = t => {
        menuStore.setDefaultActive(t);
        activeTab.value = t;
        router.push(t);
    };

    function initTabList() {
        let tbs = localStorage.getItem("tabList");
        if (tbs) {
            tabList.value = JSON.parse(tbs);
        }
    }

    initTabList();

    const removeTab = t => {
        // 获取导航数组
        let tabs = tabList.value;
        // 获取激活导航
        let a = activeTab.value;
        // 如果删除的是当前的激活的导航
        if (a === t) {
            // 遍历所有的导航标签
            tabs.forEach((tab, index) => {
                // 如果遍历的导航是当前高亮的
                if (tab.path === t) {
                    // 获取下一个或者是前一个
                    const nextTab = tabs[index + 1] || tabs[index - 1];
                    // 如果有就修改需要激活的导航
                    if (nextTab) {
                        a = nextTab.path;
                    }
                }
            });
        }

        // 重新设置激活的标签
        activeTab.value = a;
        // 获取新的标签数组
        tabList.value = tabList.value.filter(tab => tab.path !== t);
        // 重新保存一下
        localStorage.setItem("tabList", JSON.stringify(tabList.value));
    };

    const handleClose = c => {
        console.log(c);
        if (c === "clearAll") {
            // 切换回首页
            activeTab.value = "/";
            // 过滤只剩下首页
            tabList.value = [{ title: "后台首页", path: "/" }];
        } else if (c === "clearOther") {
            // 过滤只剩下首页和当前激活
            tabList.value = tabList.value.filter(
                tab => tab.path === "/" || tab.path === activeTab.value
            );
        }
        console.log(tabList.value);
        localStorage.setItem("tabList", JSON.stringify(tabList.value));
    };
    return {
        activeTab,
        tabList,
        changeTab,
        removeTab,
        handleClose,
    };
}
