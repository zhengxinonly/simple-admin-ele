import { defineStore } from "pinia";
import { useRouter } from "vue-router";
import { computed, ref } from "vue";

const router = useRouter();

export const useMenuStore = defineStore(
    "menu_store",
    () => {
        // 侧边宽度
        const asideWidth = ref("250px");
        const tabList = ref([]);
        const activeTab = ref(null);

        // 展开/缩起侧边
        const handleAsideWidth = () => {
            if (asideWidth.value === "250px") {
                asideWidth.value = isMobile.value ? "0px" : "64px";
            } else {
                asideWidth.value = "250px";
            }
        };

        const setDefaultActive = path => {
            activeTab.value = path;
        };
        const addTab = tab => {
            let noTab = tabList.value.findIndex(t => t.path === tab.path) === -1;
            if (noTab) {
                tabList.value.push(tab);
            }
        };
        const clearMenu = () => {
            tabList.value.splice(0, tabList.value.length);
        };

        const changeTab = t => {
            setDefaultActive(t);
            activeTab.value = t;
            router.push(t);
        };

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
            this.activeTab = a;
            // 获取新的标签数组
            this.tabList = this.tabList.filter(tab => tab.path !== t);
        };

        const isCollapse = () => {
            return !(asideWidth.value === "250px");
        };

        const handleClose = c => {
            if (c === "clearAll") {
                // 切换回首页
                activeTab.value = "/";
                // 过滤只剩下首页
                tabList.value = [{ title: "后台首页", path: "/admin" }];
            } else if (c === "clearOther") {
                // 过滤只剩下首页和当前激活
                tabList.value = tabList.value.filter(
                    tab => tab.path === "/" || tab.path === activeTab.value
                );
            }
        };
        const isMobile = computed(() => {
            const ua = navigator.userAgent;
            const regex = /(Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini)/i;
            return regex.test(ua);
        });
        return {
            asideWidth,
            handleAsideWidth,
            tabList,
            activeTab,
            setDefaultActive,
            clearMenu,
            isCollapse,
            addTab,
            changeTab,
            removeTab,
            handleClose,
        };
    },
    {
        persist: true,
    }
);
//
//   defineStore('menu-store', {
//   state: () => {
//     return {
//       tabList: [],
//       defaultActive: '/',
//       activeTab: '',
//       asideWidth: '250px',
//     }
//   },
//   getters: {
//     isCollapse() {
//       return !(this.asideWidth === '250px')
//     },
//   },
//   actions: {
//     setDefaultActive(path) {
//       this.defaultActive = path
//     },
//     clearMenu() {
//       this.tabList.splice(0, tabList.length)
//     },
//     addTab(tab) {
//       let noTab = this.tabList.findIndex((t) => t.path === tab.path) === -1
//       if (noTab) {
//         this.tabList.push(tab)
//       }
//     },
//     changeTab(t) {
//       this.setDefaultActive(t)
//       this.activeTab = t
//       router.push(t)
//     },
//     removeTab(t) {
//       // 获取导航数组
//       let tabs = this.tabList
//       // 获取激活导航
//       let a = this.activeTab
//
//       // 如果删除的是当前的激活的导航
//       if (a === t) {
//         // 遍历所有的导航标签
//         tabs.forEach((tab, index) => {
//           // 如果遍历的导航是当前高亮的
//           if (tab.path === t) {
//             // 获取下一个或者是前一个
//             const nextTab = tabs[index + 1] || tabs[index - 1]
//             // 如果有就修改需要激活的导航
//             if (nextTab) {
//               a = nextTab.path
//             }
//           }
//         })
//       }
//
//       // 重新设置激活的标签
//       this.activeTab = a
//       // 获取新的标签数组
//       this.tabList = this.tabList.filter((tab) => tab.path !== t)
//     },
//     handleClose(c) {
//       if (c === 'clearAll') {
//         // 切换回首页
//         this.activeTab = '/'
//         // 过滤只剩下首页
//         this.tabList = [{ title: '后台首页', path: '/admin' }]
//       } else if (c === 'clearOther') {
//         // 过滤只剩下首页和当前激活
//         this.tabList = this.tabList.filter((tab) => tab.path === '/' || tab.path === this.activeTab)
//       }
//     },
//   },
//   persist: {
//     storage: sessionStorage,
//   },
// })
